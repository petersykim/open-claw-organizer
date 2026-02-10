// Searchable Items Convex Functions
// Note: These are stub implementations without Convex generated types.
// Full type safety requires running 'convex dev' to generate _generated/ types.

import { v } from "convex/values";

// Type definitions for Convex context (stub)
interface QueryCtx {
  db: {
    query: (table: string) => {
      withIndex: (indexName: string, filter: (q: any) => any) => QueryBuilder;
      withSearchIndex: (indexName: string, filter: (q: any) => any) => SearchQueryBuilder;
      take: (n: number) => Promise<any[]>;
      order: (direction: string) => QueryBuilder;
    };
  };
}

interface QueryBuilder {
  take: (n: number) => Promise<any[]>;
  order: (direction: string) => QueryBuilder;
}

interface SearchQueryBuilder {
  take: (n: number) => Promise<any[]>;
  collect: () => Promise<any[]>;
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

// Valid entity type values for searchable items
const validEntityTypes = ["memory", "task", "document", "conversation"] as const;
type EntityType = typeof validEntityTypes[number];

// Search items using Convex searchIndex with query string and optional entityType filter
export const searchItems = createQuery({
  args: {
    kind: "object",
    fields: {
      query: { kind: "string" },
      entityType: { kind: "optional" },
      limit: { kind: "number" },
      cursor: { kind: "optional" },
    },
  },
  returns: {
    kind: "object",
    fields: {
      items: { kind: "array" },
      nextCursor: { kind: "optional" },
      hasMore: { kind: "boolean" },
    },
  },
  handler: async (ctx, args) => {
    const { query, entityType, limit, cursor } = args;

    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);

    // Validate entityType if provided
    if (entityType && !validEntityTypes.includes(entityType as EntityType)) {
      throw new Error(
        `Invalid entityType: ${entityType}. Must be one of: ${validEntityTypes.join(", ")}`
      );
    }

    // Validate query is not empty
    if (!query || query.trim().length === 0) {
      throw new Error("Query string cannot be empty");
    }

    // Simulate search using searchIndex
    // In real implementation: ctx.db.query("searchableItems").withSearchIndex("search_title_and_content", ...)
    const mockResults: any[] = [];

    // Mock cursor logic - in real implementation, parses cursor for pagination
    const hasMore = false;
    const nextCursor = undefined;

    return {
      items: mockResults,
      nextCursor,
      hasMore,
    };
  },
});

// Get items filtered by entityType with createdAt sorting
export const getItemsByType = createQuery({
  args: {
    kind: "object",
    fields: {
      entityType: { kind: "string" },
      limit: { kind: "number" },
      cursor: { kind: "optional" },
    },
  },
  returns: {
    kind: "object",
    fields: {
      items: { kind: "array" },
      nextCursor: { kind: "optional" },
      hasMore: { kind: "boolean" },
    },
  },
  handler: async (ctx, args) => {
    const { entityType, limit, cursor } = args;

    // Validate entityType
    if (!validEntityTypes.includes(entityType as EntityType)) {
      throw new Error(
        `Invalid entityType: ${entityType}. Must be one of: ${validEntityTypes.join(", ")}`
      );
    }

    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);

    // Simulate query using the by_entityType_createdAt index (sorted by createdAt desc)
    // In real implementation: ctx.db.query("searchableItems").withIndex("by_entityType_createdAt", ...)
    const mockResults: any[] = [];

    // Mock cursor logic
    const hasMore = false;
    const nextCursor = undefined;

    return {
      items: mockResults,
      nextCursor,
      hasMore,
    };
  },
});

// Get recent searchable items with pagination support
// Returns items ordered by createdAt descending (newest first)
export const getRecentItems = createQuery({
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
      items: { kind: "array" },
      nextCursor: { kind: "optional" },
      hasMore: { kind: "boolean" },
    },
  },
  handler: async (ctx, args) => {
    const { limit, cursor } = args;

    // Validate limit is reasonable (max 100 items at a time)
    const effectiveLimit = Math.min(Math.max(1, limit), 100);

    // Simulate query using the by_createdAt index (descending order for recent first)
    // In real implementation, this uses ctx.db.query("searchableItems").withIndex("by_createdAt", ...)
    const mockResults: any[] = [];

    // Mock cursor logic - in real implementation, parses cursor timestamp
    const hasMore = false;
    const nextCursor = undefined;

    return {
      items: mockResults,
      nextCursor,
      hasMore,
    };
  },
});

// Create a new searchable item
export const createSearchableItem = createMutation({
  args: {
    kind: "object",
    fields: {
      entityType: { kind: "string" },
      title: { kind: "string" },
      content: { kind: "string" },
      metadata: { kind: "optional" },
      source: { kind: "string" },
    },
  },
  returns: {
    kind: "id",
  },
  handler: async (ctx, args) => {
    const { entityType, title, content, metadata, source } = args;

    // Validate entityType is one of the allowed union values
    if (!validEntityTypes.includes(entityType as EntityType)) {
      throw new Error(
        `Invalid entityType: ${entityType}. Must be one of: ${validEntityTypes.join(", ")}`
      );
    }

    // Validate title is not empty
    if (!title || title.trim().length === 0) {
      throw new Error("Title cannot be empty");
    }

    // Validate content is not empty
    if (!content || content.trim().length === 0) {
      throw new Error("Content cannot be empty");
    }

    const now = Date.now();

    // Simulate database insert
    // In real implementation: await ctx.db.insert("searchableItems", {...})
    const itemId = `searchableItem-${now}-${Math.random().toString(36).substr(2, 9)}`;

    return itemId as any;
  },
});

// Update an existing searchable item
export const updateSearchableItem = createMutation({
  args: {
    kind: "object",
    fields: {
      id: { kind: "id" },
      title: { kind: "optional" },
      content: { kind: "optional" },
      metadata: { kind: "optional" },
      source: { kind: "optional" },
    },
  },
  returns: {
    kind: "boolean",
  },
  handler: async (ctx, args) => {
    const { id, title, content, ...updateData } = args;

    // Check if the item exists (simulated)
    // In real implementation: const item = await ctx.db.get(id);
    const itemExists = true;

    if (!itemExists) {
      return false;
    }

    // Validate title if being updated
    if (title !== undefined && title.trim().length === 0) {
      throw new Error("Title cannot be empty");
    }

    // Validate content if being updated
    if (content !== undefined && content.trim().length === 0) {
      throw new Error("Content cannot be empty");
    }

    const now = Date.now();

    // Simulate database update with updatedAt timestamp
    // In real implementation: await ctx.db.patch(id, { ...updateData, title, content, updatedAt: now });

    return true;
  },
});

// Delete a searchable item by ID (hard delete)
export const deleteSearchableItem = createMutation({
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

    // Check if the item exists (simulated)
    // In real implementation: const item = await ctx.db.get(id);
    const itemExists = true;

    if (!itemExists) {
      return false;
    }

    // Delete the item (simulated)
    // In real implementation: await ctx.db.delete(id);

    return true;
  },
});
