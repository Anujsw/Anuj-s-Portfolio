import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { InquiryStore } from './store';

function tempDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'anuj-inquiries-'));
}

const sample = {
  name: 'Recruiter',
  email: 'hiring@example.com',
  topic: 'AI / ML Role',
  message: 'We would like to talk about a role.',
};

test('InquiryStore keeps records on disk across restarts', () => {
  const dir = tempDir();
  const first = new InquiryStore(dir);
  const saved = first.add(sample);

  assert.equal(first.count(), 1);
  assert.match(saved.id, /^inq_/);
  assert.ok(fs.existsSync(path.join(dir, 'inquiries.json')));

  const reopened = new InquiryStore(dir);
  assert.equal(reopened.count(), 1);
  assert.equal(reopened.list()[0].email, sample.email);

  fs.rmSync(dir, { recursive: true, force: true });
});

test('InquiryStore lists newest first and caps the stored history', () => {
  const dir = tempDir();
  const store = new InquiryStore(dir, 'inquiries.json', 3);

  store.add({ ...sample, email: 'one@example.com' });
  store.add({ ...sample, email: 'two@example.com' });
  store.add({ ...sample, email: 'three@example.com' });
  store.add({ ...sample, email: 'four@example.com' });

  const emails = store.list().map((record) => record.email);
  assert.deepEqual(emails, ['four@example.com', 'three@example.com', 'two@example.com']);

  fs.rmSync(dir, { recursive: true, force: true });
});

test('InquiryStore removes a record by id and reports stats', () => {
  const dir = tempDir();
  const store = new InquiryStore(dir);
  const record = store.add(sample);

  const stats = store.stats();
  assert.equal(stats.total, 1);
  assert.equal(stats.byTopic['AI / ML Role'], 1);
  assert.ok(stats.latestReceivedAt);

  assert.equal(store.remove(record.id), true);
  assert.equal(store.remove(record.id), false);
  assert.equal(store.count(), 0);

  fs.rmSync(dir, { recursive: true, force: true });
});

test('InquiryStore recovers from a corrupt data file', () => {
  const dir = tempDir();
  fs.writeFileSync(path.join(dir, 'inquiries.json'), '{not json', 'utf8');

  const store = new InquiryStore(dir);
  assert.equal(store.count(), 0);

  const backups = fs.readdirSync(dir).filter((name) => name.includes('.corrupt-'));
  assert.equal(backups.length, 1);

  fs.rmSync(dir, { recursive: true, force: true });
});
