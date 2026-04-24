import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Internship procedures
  internships: router({
    list: publicProcedure.query(async () => {
      return db.getInternships();
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getInternshipById(input.id);
      }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string(),
          company: z.string(),
          location: z.string(),
          latitude: z.number(),
          longitude: z.number(),
          startDate: z.string().or(z.date()),
          endDate: z.string().or(z.date()),
          description: z.string().optional(),
          philosophy: z.string().optional(),
          themeColor: z.string().optional(),
          themeAccent: z.string().optional(),
          backgroundGradient: z.string().optional(),
          logoUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const startDate = typeof input.startDate === "string" ? new Date(input.startDate) : input.startDate;
        const endDate = typeof input.endDate === "string" ? new Date(input.endDate) : input.endDate;
        return db.createInternship({ ...input, startDate, endDate, latitude: input.latitude.toString(), longitude: input.longitude.toString() });
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          company: z.string().optional(),
          location: z.string().optional(),
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          startDate: z.string().or(z.date()).optional(),
          endDate: z.string().or(z.date()).optional(),
          description: z.string().optional(),
          philosophy: z.string().optional(),
          themeColor: z.string().optional(),
          themeAccent: z.string().optional(),
          backgroundGradient: z.string().optional(),
          logoUrl: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const { id, startDate, endDate, latitude, longitude, ...data } = input;
        const startDateObj = startDate ? (typeof startDate === "string" ? new Date(startDate) : startDate) : undefined;
        const endDateObj = endDate ? (typeof endDate === "string" ? new Date(endDate) : endDate) : undefined;
        const updateData = {
          ...data,
          ...(startDateObj && { startDate: startDateObj }),
          ...(endDateObj && { endDate: endDateObj }),
          ...(latitude && { latitude: latitude.toString() }),
          ...(longitude && { longitude: longitude.toString() }),
        };
        return db.updateInternship(id, updateData);
      }),
  }),

  // Daily log procedures
  dailyLogs: router({
    listByInternship: publicProcedure
      .input(z.object({ internshipId: z.number() }))
      .query(async ({ input }) => {
        return db.getDailyLogsByInternship(input.internshipId);
      }),

    getByDate: publicProcedure
      .input(z.object({ internshipId: z.number(), date: z.string() }))
      .query(async ({ input }) => {
        return db.getDailyLogByDate(input.internshipId, input.date);
      }),

    create: protectedProcedure
      .input(
        z.object({
          internshipId: z.number(),
          date: z.string().or(z.date()),
          attended: z.boolean().optional(),
          reason: z.string().optional(),
          notes: z.string().optional(),
          obstacles: z.boolean().optional(),
          obstacleDetails: z.string().optional(),
          mood: z.enum(["happy", "neutral", "sad", "frustrated", "energized"]).optional(),
          moodNote: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const date = typeof input.date === "string" ? new Date(input.date) : input.date;
        return db.createDailyLog({ ...input, date });
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          internshipId: z.number().optional(),
          date: z.string().or(z.date()).optional(),
          attended: z.boolean().optional(),
          reason: z.string().optional(),
          notes: z.string().optional(),
          obstacles: z.boolean().optional(),
          obstacleDetails: z.string().optional(),
          mood: z.enum(["happy", "neutral", "sad", "frustrated", "energized"]).optional(),
          moodNote: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const { id, date, ...data } = input;
        const dateObj = date ? (typeof date === "string" ? new Date(date) : date) : undefined;
        return db.updateDailyLog(id, { ...data, ...(dateObj && { date: dateObj }) });
      }),
  }),

  // Task procedures
  tasks: router({
    listByDailyLog: publicProcedure
      .input(z.object({ dailyLogId: z.number() }))
      .query(async ({ input }) => {
        return db.getTasksByDailyLog(input.dailyLogId);
      }),

    create: protectedProcedure
      .input(
        z.object({
          dailyLogId: z.number(),
          title: z.string(),
          description: z.string().optional(),
          completed: z.boolean().optional(),
          priority: z.enum(["low", "medium", "high"]).optional(),
          dueDate: z.string().or(z.date()).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const dueDate = input.dueDate ? (typeof input.dueDate === "string" ? new Date(input.dueDate) : input.dueDate) : undefined;
        const taskData: any = { ...input };
        if (dueDate) taskData.dueDate = dueDate;
        return db.createTask(taskData);
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          dailyLogId: z.number().optional(),
          title: z.string().optional(),
          description: z.string().optional(),
          completed: z.boolean().optional(),
          priority: z.enum(["low", "medium", "high"]).optional(),
          dueDate: z.string().or(z.date()).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const { id, dueDate, ...data } = input;
        const dueDateObj = dueDate ? (typeof dueDate === "string" ? new Date(dueDate) : dueDate) : undefined;
        return db.updateTask(id, { ...data, ...(dueDateObj && { dueDate: dueDateObj }) });
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        return db.deleteTask(input.id);
      }),
  }),

  // Kudos procedures
  kudos: router({
    getCount: publicProcedure
      .input(z.object({ dailyLogId: z.number() }))
      .query(async ({ input }) => {
        return db.getKudosCount(input.dailyLogId);
      }),

    add: publicProcedure
      .input(z.object({ dailyLogId: z.number(), visitorId: z.string() }))
      .mutation(async ({ input }) => {
        return db.addKudos(input.dailyLogId, input.visitorId);
      }),
  }),

  // Guestbook procedures
  guestbook: router({
    list: publicProcedure
      .input(z.object({ dailyLogId: z.number() }))
      .query(async ({ input }) => {
        return db.getGuestbookEntries(input.dailyLogId);
      }),

    listByInternship: publicProcedure
      .input(z.object({ internshipId: z.number() }))
      .query(async ({ input }) => {
        return db.getAllGuestbookEntries(input.internshipId);
      }),

    create: publicProcedure
      .input(
        z.object({
          dailyLogId: z.number(),
          visitorName: z.string().optional(),
          comment: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createGuestbookEntry({
          ...input,
          approved: false,
        });
      }),

    approve: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        return db.approveGuestbookEntry(input.id);
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        return db.deleteGuestbookEntry(input.id);
      }),
  }),

  // Recruiter mode procedures
  recruiterMode: router({
    analyze: protectedProcedure
      .input(
        z.object({
          internshipId: z.number(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }

        const internship = await db.getInternshipById(input.internshipId);
        if (!internship) {
          throw new Error("Internship not found");
        }

        const dailyLogs = await db.getDailyLogsByInternship(input.internshipId);
        const achievements = await db.getAchievementsByInternship(input.internshipId);

        const logsText = dailyLogs
          .map(
            (log) =>
              `Date: ${log.date}\nAttended: ${log.attended}\nNotes: ${log.notes || "N/A"}\nMood: ${log.mood || "N/A"}\nObstacles: ${log.obstacles ? log.obstacleDetails : "None"}`
          )
          .join("\n\n");

        const prompt = `You are an expert HR consultant analyzing an internship portfolio. Based on the following internship details and daily logs, extract and highlight the most impactful achievements, quantified results, and key talking points suitable for recruiters and HR professionals.

Internship: ${internship.title} at ${internship.company}
Philosophy: ${internship.philosophy || "N/A"}
Duration: ${internship.startDate} to ${internship.endDate}

Daily Logs:
${logsText}

Please provide a JSON response with the following structure:
{
  "achievements": ["achievement 1", "achievement 2", ...],
  "quantifiedImpact": ["metric 1 with 20% improvement", "metric 2 with X hours saved", ...],
  "talkingPoints": ["talking point 1", "talking point 2", ...],
  "interviewQuestions": ["question 1", "question 2", ...]
}

Focus on:
1. Measurable outcomes and impact
2. Skills demonstrated
3. Problem-solving abilities
4. Leadership and collaboration
5. Technical competencies
6. Growth and learning`;

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content:
                "You are an expert HR consultant. Always respond with valid JSON only, no markdown formatting.",
            },
            { role: "user", content: prompt },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "recruiter_analysis",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  achievements: {
                    type: "array",
                    items: { type: "string" },
                    description: "Key achievements from the internship",
                  },
                  quantifiedImpact: {
                    type: "array",
                    items: { type: "string" },
                    description: "Measurable results and impact statements",
                  },
                  talkingPoints: {
                    type: "array",
                    items: { type: "string" },
                    description: "HR-tailored summary points",
                  },
                  interviewQuestions: {
                    type: "array",
                    items: { type: "string" },
                    description: "Suggested interview questions",
                  },
                },
                required: ["achievements", "quantifiedImpact", "talkingPoints", "interviewQuestions"],
                additionalProperties: false,
              },
            },
          },
        });

        const content = response.choices[0]?.message.content;
        if (!content) {
          throw new Error("Failed to get LLM response");
        }

        const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));

        // Store achievements in database
        for (const achievement of parsed.achievements) {
          await db.createAchievement({
            internshipId: input.internshipId,
            title: achievement,
            recruiterHighlight: true,
          });
        }

        return parsed;
      }),

    getHighlights: publicProcedure
      .input(z.object({ internshipId: z.number() }))
      .query(async ({ input }) => {
        return db.getAchievementsByInternship(input.internshipId);
      }),
  }),

  // Achievement procedures
  achievements: router({
    listByInternship: publicProcedure
      .input(z.object({ internshipId: z.number() }))
      .query(async ({ input }) => {
        return db.getAchievementsByInternship(input.internshipId);
      }),

    create: protectedProcedure
      .input(
        z.object({
          internshipId: z.number(),
          title: z.string(),
          description: z.string().optional(),
          date: z.string().or(z.date()).optional(),
          impact: z.string().optional(),
          recruiterHighlight: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const date = input.date ? (typeof input.date === "string" ? new Date(input.date) : input.date) : undefined;
        const achData: any = { ...input };
        if (date) achData.date = date;
        return db.createAchievement(achData);
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          internshipId: z.number().optional(),
          title: z.string().optional(),
          description: z.string().optional(),
          date: z.string().or(z.date()).optional(),
          impact: z.string().optional(),
          recruiterHighlight: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized: Admin only");
        }
        const { id, date, ...data } = input;
        const dateObj = date ? (typeof date === "string" ? new Date(date) : date) : undefined;
        return db.updateAchievement(id, { ...data, ...(dateObj && { date: dateObj }) });
      }),
  }),
});

export type AppRouter = typeof appRouter;
