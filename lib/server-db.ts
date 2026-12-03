import { promises as fs } from 'node:fs';
import path from 'node:path';
import { INITIAL_IMPACT_METRICS, UPCOMING_EVENTS, GALLERY_ITEMS } from '@/lib/data';

export type Database = {
  volunteers: any[];
  donations: any[];
  contacts: any[];
  metrics: any[];
  events: any[];
  gallery: any[];
  registrations: any[];
};

const filePath = path.join(process.cwd(), 'data', 'astha-database.json');
let queue: Promise<void> = Promise.resolve();

const defaults = (): Database => ({
  volunteers: [],
  donations: [],
  contacts: [],
  metrics: INITIAL_IMPACT_METRICS,
  events: UPCOMING_EVENTS,
  gallery: GALLERY_ITEMS,
  registrations: [],
});

async function ensureDatabase() {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify(defaults(), null, 2), 'utf8');
  }
}

export async function readDatabase(): Promise<Database> {
  await ensureDatabase();
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return { ...defaults(), ...JSON.parse(raw) };
  } catch {
    const initial = defaults();
    await writeDatabase(initial);
    return initial;
  }
}

export async function writeDatabase(data: Database): Promise<void> {
  const task = queue.then(async () => {
    await ensureDatabase();
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  });
  queue = task.catch(() => undefined);
  await task;
}

export async function updateDatabase<T>(updater: (db: Database) => T | Promise<T>): Promise<T> {
  const task = queue.then(async () => {
    const db = await readDatabase();
    const result = await updater(db);
    await ensureDatabase();
    await fs.writeFile(filePath, JSON.stringify(db, null, 2), 'utf8');
    return result;
  });
  queue = task.then(() => undefined, () => undefined);
  return task;
}
