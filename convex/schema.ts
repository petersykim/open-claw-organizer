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
});
