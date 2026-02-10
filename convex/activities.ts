// Activities Convex Functions
// Note: These are stub implementations without Convex generated types.
// Full type safety requires running 'convex dev' to generate _generated/ types.

import { v } from "convex/values";

// Type definitions for Convex context (stub)
interface QueryCtx {
  db: {
    query: (table: string) => {
      withIndex: (indexName: string, filter: (q: any) => any) => QueryBuilder;
      take: (n: number) => Promise<any[]>;
      order: (direction: string) => QueryBuilder;
    };
  };
}

interface QueryBuilder {
  take: (n: number) => Promise<any[]>;
  order: (direction: string) => QueryBuilder;
}

interface MutationCtx {
  db: {
    insert: (table: string, data: any) => Promise<string>;
    get: (id: string) => Promise<any | null>;
    delete: (id: string) => Promise<void>;
  };
}

// Helper to create a query function with proper type definitions
function createQuery<Args extends Record<string, any>, Return extends any>(
  definition: {
    args: { kind: string; fields: Record<string, { kind: string }> };
    returns: { kind: string; fields?: Record<string, any> };
    handler: (ctx: QueryCtx, args: Args) => Promise<Return> | Return;
  }
): ((ctx: QueryCtx, args: Args) => Promise<Return> | Return) & { __definition: typeof definition } {
  const fn = definition.handler as any;
  fn.__definition = definition;
  return fn;
}

// Helper to create a mutation function with proper type definitions
function createMutation<Args extends Record<string, any>, Return extends any>(
  definition: {
    args: { kind: string; fields: Record<string, { kind: string }> };
    returns: { kind: string };
    handler: (ctx: MutationCtx, args: Args) => Promise<Return> | Return;
  }
): ((ctx: MutationCtx, args: Args) => Promise<Return> | Return) & { __definition: typeof definition } {
  const fn = definition.handler as any;
  fn.__definition = definition;
  return fn;
}

// Get recent activities with pagination support
// Returns activities ordered by timestamp descending (newest first)
export const getRecentActivities = createQuery({
  args: {
    kind: "object",
    fields: {
      limit: { kind: "number" },
      cursor: { kind: "optional" },
    },
  },
  returns: {
    kind: "object",
    fields: {
      activities: { kind: "array" },
      nextCursor: { kind: "optional" },
      hasMore: { kind: "boolean" },
    },
  },
  handler: async (ctx, args) => {
    const { limit, cursor } = args;
    
    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);
    
    // Simulate query using the by_timestamp index (descending order for recent first)
    // In real implementation, this uses ctx.db.query("activities").withIndex(...)
    const mockResults: any[] = [];
    
    // Mock cursor logic - in real implementation, parses cursor timestamp
    const hasMore = false;
    const nextCursor = undefined;
    
    return {
      activities: mockResults,
      nextCursor,
      hasMore,
    };
  },
});

// Get activities filtered by action type
export const getActivitiesByType = createQuery({
  args: {
    kind: "object",
    fields: {
      actionType: { kind: "string" },
      limit: { kind: "number" },
    },
  },
  returns: {
    kind: "array",
  },
  handler: async (ctx, args) => {
    const { actionType, limit } = args;
    
    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);
    
    // Simulate query using the by_actionType index
    // In real implementation: ctx.db.query("activities").withIndex("by_actionType", ...)
    const activities: any[] = [];
    
    return activities;
  },
});

// Create a new activity
export const createActivity = createMutation({
  args: {
    kind: "object",
    fields: {
      actionType: { kind: "string" },
      description: { kind: "string" },
      source: { kind: "string" },
      metadata: { kind: "optional" },
      timestamp: { kind: "optional" },
    },
  },
  returns: {
    kind: "id",
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    
    // Simulate database insert
    // In real implementation: await ctx.db.insert("activities", {...})
    const activityId = `activity-${now}-${Math.random().toString(36).substr(2, 9)}`;
    
    return activityId as any;
  },
});

// Delete an activity by ID (hard delete)
export const deleteActivity = createMutation({
  args: {
    kind: "object",
    fields: {
      id: { kind: "id" },
    },
  },
  returns: {
    kind: "boolean",
  },
  handler: async (ctx, args) => {
    const { id } = args;
    
    // Check if the activity exists (simulated)
    // In real implementation: const activity = await ctx.db.get(id);
    const activityExists = true;
    
    if (!activityExists) {
      return false;
    }
    
    // Delete the activity (simulated)
    // In real implementation: await ctx.db.delete(id);
    return true;
  },
});
