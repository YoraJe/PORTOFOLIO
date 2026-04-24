import { eq, and, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, internships, dailyLogs, tasks, kudos, guestbookEntries, achievements } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Internship queries
export async function getInternships() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(internships).orderBy(internships.startDate);
}

export async function getInternshipById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(internships).where(eq(internships.id, id)).limit(1);
  return result[0];
}

export async function createInternship(data: typeof internships.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(internships).values(data);
}

export async function updateInternship(id: number, data: Partial<typeof internships.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(internships).set(data).where(eq(internships.id, id));
}

// Daily log queries
export async function getDailyLogsByInternship(internshipId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(dailyLogs).where(eq(dailyLogs.internshipId, internshipId)).orderBy(asc(dailyLogs.date));
}

export async function getDailyLogByDate(internshipId: number, date: string) {
  const db = await getDb();
  if (!db) return undefined;
  const dateObj = new Date(date);
  const result = await db.select().from(dailyLogs)
    .where(and(eq(dailyLogs.internshipId, internshipId), eq(dailyLogs.date, dateObj)))
    .limit(1);
  return result[0];
}

export async function createDailyLog(data: typeof dailyLogs.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(dailyLogs).values(data);
}

export async function updateDailyLog(id: number, data: Partial<typeof dailyLogs.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(dailyLogs).set(data).where(eq(dailyLogs.id, id));
}

// Task queries
export async function getTasksByDailyLog(dailyLogId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(tasks).where(eq(tasks.dailyLogId, dailyLogId));
}

export async function createTask(data: typeof tasks.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(tasks).values(data);
}

export async function updateTask(id: number, data: Partial<typeof tasks.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(tasks).set(data).where(eq(tasks.id, id));
}

export async function deleteTask(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(tasks).where(eq(tasks.id, id));
}

// Kudos queries
export async function getKudosCount(dailyLogId: number) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select().from(kudos).where(eq(kudos.dailyLogId, dailyLogId));
  return result.reduce((sum, k) => sum + k.count, 0);
}

export async function addKudos(dailyLogId: number, visitorId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(kudos)
    .where(and(eq(kudos.dailyLogId, dailyLogId), eq(kudos.visitorId, visitorId)))
    .limit(1);
  
  if (existing.length > 0) {
    return db.update(kudos).set({ count: existing[0].count + 1 }).where(eq(kudos.id, existing[0].id));
  } else {
    return db.insert(kudos).values({ dailyLogId, visitorId, count: 1 });
  }
}

// Guestbook queries
export async function getGuestbookEntries(dailyLogId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(guestbookEntries)
    .where(and(eq(guestbookEntries.dailyLogId, dailyLogId), eq(guestbookEntries.approved, true)))
    .orderBy(guestbookEntries.createdAt);
}

export async function getAllGuestbookEntries(internshipId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(guestbookEntries)
    .innerJoin(dailyLogs, eq(guestbookEntries.dailyLogId, dailyLogs.id))
    .where(eq(dailyLogs.internshipId, internshipId))
    .orderBy(guestbookEntries.createdAt);
}

export async function createGuestbookEntry(data: typeof guestbookEntries.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(guestbookEntries).values(data);
}

export async function approveGuestbookEntry(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(guestbookEntries).set({ approved: true }).where(eq(guestbookEntries.id, id));
}

export async function deleteGuestbookEntry(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(guestbookEntries).where(eq(guestbookEntries.id, id));
}

// Achievement queries
export async function getAchievementsByInternship(internshipId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(achievements)
    .where(eq(achievements.internshipId, internshipId))
    .orderBy(asc(achievements.date));
}

export async function createAchievement(data: typeof achievements.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(achievements).values(data);
}

export async function updateAchievement(id: number, data: Partial<typeof achievements.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(achievements).set(data).where(eq(achievements.id, id));
}
