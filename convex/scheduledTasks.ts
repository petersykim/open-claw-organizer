// Scheduled Tasks Convex Functions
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
    patch: (id: string, data: any) => Promise<void>;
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

// Valid status values for scheduled tasks
const validStatuses = ["pending", "completed", "cancelled"] as const;
type TaskStatus = typeof validStatuses[number];

// Get scheduled tasks with pagination, status filtering, and date range
export const getScheduledTasks = createQuery({
  args: {
    kind: "object",
    fields: {
      limit: { kind: "number" },
      cursor: { kind: "optional" },
      status: { kind: "optional" },
      startDate: { kind: "optional" },
      endDate: { kind: "optional" },
    },
  },
  returns: {
    kind: "object",
    fields: {
      tasks: { kind: "array" },
      nextCursor: { kind: "optional" },
      hasMore: { kind: "boolean" },
    },
  },
  handler: async (ctx, args) => {
    const { limit, cursor, status, startDate, endDate } = args;
    
    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);
    
    // Validate status if provided
    if (status && !validStatuses.includes(status as TaskStatus)) {
      throw new Error(`Invalid status: ${status}. Must be one of: ${validStatuses.join(", ")}`);
    }
    
    // Validate date range if both provided
    if (startDate && endDate && startDate > endDate) {
      throw new Error("startDate must be less than or equal to endDate");
    }
    
    // Simulate query with filters
    // In real implementation: ctx.db.query("scheduledTasks").withIndex(...)
    const mockResults: any[] = [];
    
    // Mock cursor logic - in real implementation, parses cursor timestamp
    const hasMore = false;
    const nextCursor = undefined;
    
    return {
      tasks: mockResults,
      nextCursor,
      hasMore,
    };
  },
});

// Get tasks filtered by status
export const getTasksByStatus = createQuery({
  args: {
    kind: "object",
    fields: {
      status: { kind: "string" },
      limit: { kind: "number" },
    },
  },
  returns: {
    kind: "array",
  },
  handler: async (ctx, args) => {
    const { status, limit } = args;
    
    // Validate status
    if (!validStatuses.includes(status as TaskStatus)) {
      throw new Error(`Invalid status: ${status}. Must be one of: ${validStatuses.join(", ")}`);
    }
    
    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);
    
    // Simulate query using the by_status index
    // In real implementation: ctx.db.query("scheduledTasks").withIndex("by_status", ...)
    const tasks: any[] = [];
    
    return tasks;
  },
});

// Get upcoming tasks (pending tasks scheduled for future)
export const getUpcomingTasks = createQuery({
  args: {
    kind: "object",
    fields: {
      limit: { kind: "number" },
      hoursAhead: { kind: "optional" },
    },
  },
  returns: {
    kind: "array",
  },
  handler: async (ctx, args) => {
    const { limit, hoursAhead } = args;
    
    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);
    
    // Calculate the cutoff time (default to 24 hours ahead if not specified)
    const now = Date.now();
    const cutoffTime = hoursAhead 
      ? now + (hoursAhead * 60 * 60 * 1000) 
      : now + (24 * 60 * 60 * 1000);
    
    // Simulate query for upcoming pending tasks
    // In real implementation: ctx.db.query("scheduledTasks").withIndex("by_scheduledAt_status", ...)
    const tasks: any[] = [];
    
    return tasks;
  },
});

// Create a new scheduled task
export const createScheduledTask = createMutation({
  args: {
    kind: "object",
    fields: {
      title: { kind: "string" },
      description: { kind: "optional" },
      scheduledAt: { kind: "number" },
      durationMinutes: { kind: "optional" },
      recurrenceRule: { kind: "optional" },
      status: { kind: "optional" },
      source: { kind: "string" },
    },
  },
  returns: {
    kind: "id",
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    
    // Validate status if provided, otherwise default to "pending"
    const status = args.status || "pending";
    if (!validStatuses.includes(status as TaskStatus)) {
      throw new Error(`Invalid status: ${status}. Must be one of: ${validStatuses.join(", ")}`);
    }
    
    // Validate scheduledAt is in the future (business rule)
    if (args.scheduledAt < now) {
      throw new Error("scheduledAt must be in the future");
    }
    
    // Simulate database insert
    // In real implementation: await ctx.db.insert("scheduledTasks", {...})
    const taskId = `scheduledTask-${now}-${Math.random().toString(36).substr(2, 9)}`;
    
    return taskId as any;
  },
});

// Update an existing scheduled task
export const updateScheduledTask = createMutation({
  args: {
    kind: "object",
    fields: {
      id: { kind: "id" },
      title: { kind: "optional" },
      description: { kind: "optional" },
      scheduledAt: { kind: "optional" },
      durationMinutes: { kind: "optional" },
      recurrenceRule: { kind: "optional" },
      status: { kind: "optional" },
      source: { kind: "optional" },
    },
  },
  returns: {
    kind: "boolean",
  },
  handler: async (ctx, args) => {
    const { id, status, ...updateData } = args;
    
    // Check if the task exists (simulated)
    // In real implementation: const task = await ctx.db.get(id);
    const taskExists = true;
    
    if (!taskExists) {
      return false;
    }
    
    // Validate status if being updated
    if (status && !validStatuses.includes(status as TaskStatus)) {
      throw new Error(`Invalid status: ${status}. Must be one of: ${validStatuses.join(", ")}`);
    }
    
    const now = Date.now();
    
    // Simulate database update with updatedAt
    // In real implementation: await ctx.db.patch(id, { ...updateData, status, updatedAt: now });
    
    return true;
  },
});

// Delete a scheduled task by ID (hard delete)
export const deleteScheduledTask = createMutation({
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
    
    // Check if the task exists (simulated)
    // In real implementation: const task = await ctx.db.get(id);
    const taskExists = true;
    
    if (!taskExists) {
      return false;
    }
    
    // Delete the task (simulated)
    // In real implementation: await ctx.db.delete(id);
    
    return true;
  },
});
