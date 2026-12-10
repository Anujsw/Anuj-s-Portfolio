import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROFILE,
  PROJECTS,
  RESUME_ENTRIES,
  filterProjects,
  parseRoute,
  splitWordsWithIndex,
  toDevanagari,
} from './portfolio';

test('toDevanagari converts ASCII digits to Devanagari numerals', () => {
  assert.equal(toDevanagari('01'), '०१');
  assert.equal(toDevanagari('06'), '०६');
  assert.equal(toDevanagari('2025'), '२०२५');
});

test('filterProjects filters accurately by category and All', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 6);
  assert.equal(filterProjects(PROJECTS, 'AI & Vision').length, 3);
  assert.equal(filterProjects(PROJECTS, 'Data & SQL').length, 1);
  assert.equal(filterProjects(PROJECTS, 'IoT & Hardware').length, 2);
});

test('splitWordsWithIndex preserves order and word indices', () => {
  const result = splitWordsWithIndex('Real-time AI & Data');
  assert.deepEqual(result, [
    { word: 'Real-time', index: 0 },
    { word: 'AI', index: 1 },
    { word: '&', index: 2 },
    { word: 'Data', index: 3 },
  ]);
});

test('parseRoute resolves all dedicated multi-page routes cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/works'), { page: 'works' });
  assert.deepEqual(parseRoute('/works/face-mask-detection'), {
    page: 'case-study',
    slug: 'face-mask-detection',
  });
  assert.deepEqual(parseRoute('/works/unknown-slug'), { page: 'works' });
  assert.deepEqual(parseRoute('/capabilities'), { page: 'capabilities' });
  assert.deepEqual(parseRoute('/capabilities/data-engineering'), {
    page: 'capabilities',
    serviceId: 'data-engineering',
  });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
  assert.deepEqual(parseRoute('/contact'), { page: 'contact' });
});

test('Anuj CV metadata, anime cutout paths, and project images are wired', () => {
  assert.equal(PROFILE.fullName, 'Anuj Sanjay Wadnere');
  assert.equal(PROFILE.email, 'awadnere111@gmail.com');
  assert.equal(PROFILE.copyright.regNo, '7080/2025-CO/L');
  assert.equal(PROFILE.animeHero, '/assets/anuj-anime-hero.png');
  assert.equal(PROFILE.animeAvatar, '/assets/anuj-anime-avatar.png');
  assert.equal(RESUME_ENTRIES.length, 5);
  assert.equal('phone' in PROFILE, false);
  const photoProjects = PROJECTS.filter((p) => Boolean(p.imageUrl));
  assert.equal(photoProjects.length, 5);
});
