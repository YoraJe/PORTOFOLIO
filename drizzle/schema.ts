import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, date, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Internship records representing each internship experience
 */
export const internships = mysqlTable("internships", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }).notNull(),
  longitude: decimal("longitude", { precision: 11, scale: 8 }).notNull(),
  startDate: date("startDate").notNull(),
  endDate: date("endDate").notNull(),
  description: text("description"),
  philosophy: text("philosophy"),
  themeColor: varchar("themeColor", { length: 7 }).default("#1A1A1A"),
  themeAccent: varchar("themeAccent", { length: 7 }).default("#D4A574"),
  backgroundGradient: text("backgroundGradient"),
  logoUrl: varchar("logoUrl", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Internship = typeof internships.$inferSelect;
export type InsertInternship = typeof internships.$inferInsert;

/**
 * Daily logs for each internship day
 */
export const dailyLogs = mysqlTable("dailyLogs", {
  id: int("id").autoincrement().primaryKey(),
  internshipId: int("internshipId").notNull(),
  date: date("date").notNull(),
  attended: boolean("attended").default(true).notNull(),
  reason: text("reason"),
  notes: text("notes"),
  obstacles: boolean("obstacles").default(false).notNull(),
  obstacleDetails: text("obstacleDetails"),
  mood: mysqlEnum("mood", ["happy", "neutral", "sad", "frustrated", "energized"]),
  moodNote: text("moodNote"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DailyLog = typeof dailyLogs.$inferSelect;
export type InsertDailyLog = typeof dailyLogs.$inferInsert;

/**
 * Tasks associated with daily logs
 */
export const tasks = mysqlTable("tasks", {
  id: int("id").autoincrement().primaryKey(),
  dailyLogId: int("dailyLogId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  completed: boolean("completed").default(false).notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high"]).default("medium"),
  dueDate: timestamp("dueDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = typeof tasks.$inferInsert;

/**
 * Kudos (likes) on daily logs from visitors
 */
export const kudos = mysqlTable("kudos", {
  id: int("id").autoincrement().primaryKey(),
  dailyLogId: int("dailyLogId").notNull(),
  visitorId: varchar("visitorId", { length: 128 }).notNull(),
  count: int("count").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Kudos = typeof kudos.$inferSelect;
export type InsertKudos = typeof kudos.$inferInsert;

/**
 * Guestbook entries from visitors
 */
export const guestbookEntries = mysqlTable("guestbookEntries", {
  id: int("id").autoincrement().primaryKey(),
  dailyLogId: int("dailyLogId").notNull(),
  visitorName: varchar("visitorName", { length: 255 }),
  comment: text("comment").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GuestbookEntry = typeof guestbookEntries.$inferSelect;
export type InsertGuestbookEntry = typeof guestbookEntries.$inferInsert;

/**
 * Achievements extracted and highlighted for recruiter mode
 */
export const achievements = mysqlTable("achievements", {
  id: int("id").autoincrement().primaryKey(),
  internshipId: int("internshipId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  date: date("date"),
  impact: text("impact"),
  recruiterHighlight: boolean("recruiterHighlight").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = typeof achievements.$inferInsert;