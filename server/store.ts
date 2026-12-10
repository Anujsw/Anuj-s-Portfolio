import fs from 'fs';
import path from 'path';

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  source: string;
  receivedAt: string;
}

export interface InquiryInput {
  name: string;
  email: string;
  topic: string;
  message: string;
  source?: string;
}

export interface InquiryStats {
  total: number;
  latestReceivedAt: string | null;
  byTopic: Record<string, number>;
}

const DEFAULT_MAX_RECORDS = 500;

function isRecord(value: unknown): value is InquiryRecord {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === 'string' &&
    typeof row.name === 'string' &&
    typeof row.email === 'string' &&
    typeof row.topic === 'string' &&
    typeof row.message === 'string' &&
    typeof row.receivedAt === 'string'
  );
}

function createInquiryId(): string {
  const stamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 8);
  return `inq_${stamp}_${random}`;
}

/**
 * File-backed inquiry store. Records survive server restarts because every
 * write goes to a JSON file through a temp file + rename (atomic on the same
 * volume). One JSON file is enough for a portfolio site and needs no database
 * service or extra dependency.
 */
export class InquiryStore {
  readonly filePath: string;
  private readonly maxRecords: number;
  private records: InquiryRecord[] = [];
  private loaded = false;

  constructor(dataDir: string, fileName = 'inquiries.json', maxRecords = DEFAULT_MAX_RECORDS) {
    this.filePath = path.join(dataDir, fileName);
    this.maxRecords = Math.max(1, maxRecords);
  }

  count(): number {
    this.ensureLoaded();
    return this.records.length;
  }

  /** Newest first. */
  list(limit = 50): InquiryRecord[] {
    this.ensureLoaded();
    const safeLimit = Math.min(Math.max(1, Math.trunc(limit) || 50), this.records.length || 1);
    return this.records.slice(-safeLimit).reverse();
  }

  findById(id: string): InquiryRecord | undefined {
    this.ensureLoaded();
    return this.records.find((record) => record.id === id);
  }

  add(input: InquiryInput): InquiryRecord {
    this.ensureLoaded();
    const record: InquiryRecord = {
      id: createInquiryId(),
      name: input.name,
      email: input.email,
      topic: input.topic,
      message: input.message,
      source: input.source ?? 'website',
      receivedAt: new Date().toISOString(),
    };

    this.records.push(record);
    if (this.records.length > this.maxRecords) {
      this.records = this.records.slice(-this.maxRecords);
    }
    this.flush();
    return record;
  }

  remove(id: string): boolean {
    this.ensureLoaded();
    const next = this.records.filter((record) => record.id !== id);
    if (next.length === this.records.length) {
      return false;
    }
    this.records = next;
    this.flush();
    return true;
  }

  stats(): InquiryStats {
    this.ensureLoaded();
    const byTopic: Record<string, number> = {};
    for (const record of this.records) {
      byTopic[record.topic] = (byTopic[record.topic] ?? 0) + 1;
    }
    return {
      total: this.records.length,
      latestReceivedAt: this.records.length
        ? this.records[this.records.length - 1].receivedAt
        : null,
      byTopic,
    };
  }

  private ensureLoaded(): void {
    if (this.loaded) return;
    this.loaded = true;

    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });

    if (!fs.existsSync(this.filePath)) {
      this.records = [];
      this.flush();
      return;
    }

    try {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed: unknown = raw.trim() ? JSON.parse(raw) : [];
      this.records = Array.isArray(parsed) ? parsed.filter(isRecord) : [];
    } catch {
      // Keep the broken file for inspection and start with an empty store
      // instead of crashing the server on boot.
      const backup = `${this.filePath}.corrupt-${Date.now()}.bak`;
      try {
        fs.renameSync(this.filePath, backup);
      } catch {
        // Ignore: a failed backup must not stop the server.
      }
      this.records = [];
      this.flush();
    }
  }

  private flush(): void {
    const dir = path.dirname(this.filePath);
    fs.mkdirSync(dir, { recursive: true });
    const tempFile = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tempFile, `${JSON.stringify(this.records, null, 2)}\n`, 'utf8');
    fs.renameSync(tempFile, this.filePath);
  }
}
