import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  activities: defineTable({
    actionType: v.string(),
    description: v.string(),
    source: v.string(),
    metadata: v.optional(v.record(v.string(), v.any())),
    timestamp: v.number(),
    createdAt: v.number(),
  })
    .index("by_timestamp", ["timestamp"])
    .index("by_actionType", ["actionType"]),

  scheduledTasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    scheduledAt: v.number(),
    durationMinutes: v.optional(v.number()),
    recurrenceRule: v.optional(v.string()),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    source: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_scheduledAt", ["scheduledAt"])
    .index("by_status", ["status"])
    .index("by_scheduledAt_status", ["scheduledAt", "status"]),
});
