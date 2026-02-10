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

  searchableItems: defineTable({
    entityType: v.union(
      v.literal("memory"),
      v.literal("task"),
      v.literal("document"),
      v.literal("conversation")
    ),
    title: v.string(),
    content: v.string(),
    metadata: v.optional(v.record(v.string(), v.any())),
    source: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .searchIndex("search_title_and_content", {
      searchField: "title",
      filterFields: ["entityType"],
    })
    .searchIndex("search_content", {
      searchField: "content",
      filterFields: ["entityType"],
    })
    .index("by_entityType", ["entityType"])
    .index("by_createdAt", ["createdAt"])
    .index("by_updatedAt", ["updatedAt"])
    .index("by_entityType_createdAt", ["entityType", "createdAt"]),
});
