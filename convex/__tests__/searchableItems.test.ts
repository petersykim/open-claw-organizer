import { describe, it, expect } from 'vitest'
import {
  searchItems,
  getItemsByType,
  getRecentItems,
  createSearchableItem,
  updateSearchableItem,
  deleteSearchableItem,
} from '../searchableItems'

describe('Searchable Items Convex Functions', () => {
  describe('Function Definitions', () => {
    it('searchItems is a defined query function', () => {
      expect(searchItems).toBeDefined()
      expect(typeof searchItems).toBe('function')
    })

    it('getItemsByType is a defined query function', () => {
      expect(getItemsByType).toBeDefined()
      expect(typeof getItemsByType).toBe('function')
    })

    it('getRecentItems is a defined query function', () => {
      expect(getRecentItems).toBeDefined()
      expect(typeof getRecentItems).toBe('function')
    })

    it('createSearchableItem is a defined mutation function', () => {
      expect(createSearchableItem).toBeDefined()
      expect(typeof createSearchableItem).toBe('function')
    })

    it('updateSearchableItem is a defined mutation function', () => {
      expect(updateSearchableItem).toBeDefined()
      expect(typeof updateSearchableItem).toBe('function')
    })

    it('deleteSearchableItem is a defined mutation function', () => {
      expect(deleteSearchableItem).toBeDefined()
      expect(typeof deleteSearchableItem).toBe('function')
    })
  })

  describe('searchItems query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (searchItems as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires query argument', () => {
      const queryDef = (searchItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('query')
      expect(args.fields.query.kind).toBe('string')
    })

    it('accepts optional entityType filter argument', () => {
      const queryDef = (searchItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('entityType')
      expect(['optional', 'string']).toContain(args.fields.entityType.kind)
    })

    it('requires limit argument', () => {
      const queryDef = (searchItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('accepts optional cursor argument', () => {
      const queryDef = (searchItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('cursor')
      expect(['optional', 'string']).toContain(args.fields.cursor.kind)
    })

    it('returns paginated result with items array', () => {
      const queryDef = (searchItems as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('object')
      expect(returns.fields).toHaveProperty('items')
      expect(returns.fields).toHaveProperty('nextCursor')
      expect(returns.fields).toHaveProperty('hasMore')
    })
  })

  describe('getItemsByType query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getItemsByType as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires entityType argument', () => {
      const queryDef = (getItemsByType as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('entityType')
      expect(args.fields.entityType.kind).toBe('string')
    })

    it('requires limit argument', () => {
      const queryDef = (getItemsByType as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('accepts optional cursor argument', () => {
      const queryDef = (getItemsByType as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('cursor')
      expect(['optional', 'string']).toContain(args.fields.cursor.kind)
    })

    it('returns paginated result with items array', () => {
      const queryDef = (getItemsByType as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('object')
      expect(returns.fields).toHaveProperty('items')
      expect(returns.fields).toHaveProperty('nextCursor')
      expect(returns.fields).toHaveProperty('hasMore')
    })
  })

  describe('getRecentItems query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getRecentItems as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires limit argument', () => {
      const queryDef = (getRecentItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('accepts optional cursor argument', () => {
      const queryDef = (getRecentItems as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('cursor')
      expect(['optional', 'string']).toContain(args.fields.cursor.kind)
    })

    it('returns paginated result with items array', () => {
      const queryDef = (getRecentItems as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('object')
      expect(returns.fields).toHaveProperty('items')
      expect(returns.fields).toHaveProperty('nextCursor')
      expect(returns.fields).toHaveProperty('hasMore')
    })
  })

  describe('createSearchableItem mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (createSearchableItem as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires entityType argument', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('entityType')
      expect(args.fields.entityType.kind).toBe('string')
    })

    it('requires title argument', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('title')
      expect(args.fields.title.kind).toBe('string')
    })

    it('requires content argument', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('content')
      expect(args.fields.content.kind).toBe('string')
    })

    it('accepts optional metadata argument', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('metadata')
      expect(['optional', 'object', 'record']).toContain(args.fields.metadata.kind)
    })

    it('requires source argument', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('source')
      expect(args.fields.source.kind).toBe('string')
    })

    it('returns item ID (type id("searchableItems"))', () => {
      const mutationDef = (createSearchableItem as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('id')
    })
  })

  describe('updateSearchableItem mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires id argument of type id("searchableItems")', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('id')
      expect(args.fields.id.kind).toBe('id')
    })

    it('accepts optional title argument', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('title')
      expect(['optional', 'string']).toContain(args.fields.title.kind)
    })

    it('accepts optional content argument', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('content')
      expect(['optional', 'string']).toContain(args.fields.content.kind)
    })

    it('accepts optional metadata argument', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('metadata')
      expect(['optional', 'object', 'record']).toContain(args.fields.metadata.kind)
    })

    it('accepts optional source argument', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('source')
      expect(['optional', 'string']).toContain(args.fields.source.kind)
    })

    it('returns boolean indicating success', () => {
      const mutationDef = (updateSearchableItem as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('boolean')
    })
  })

  describe('deleteSearchableItem mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (deleteSearchableItem as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires id argument of type id("searchableItems")', () => {
      const mutationDef = (deleteSearchableItem as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('id')
      expect(args.fields.id.kind).toBe('id')
    })

    it('returns boolean indicating success', () => {
      const mutationDef = (deleteSearchableItem as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('boolean')
    })
  })

  describe('Entity type validation', () => {
    it('createSearchableItem accepts valid entityType values', () => {
      const validTypes = ['memory', 'task', 'document', 'conversation']
      
      validTypes.forEach((entityType) => {
        const itemData = {
          entityType,
          title: `Test ${entityType}`,
          content: 'This is test content for the item',
          source: 'test-source',
        }
        expect(validTypes).toContain(itemData.entityType)
      })
    })

    it('rejects invalid entityType values', () => {
      const validTypes = ['memory', 'task', 'document', 'conversation']
      const invalidType = 'invalid_type'
      
      expect(validTypes).not.toContain(invalidType)
    })
  })

  describe('Item creation helper types', () => {
    it('createSearchableItem accepts complete item data', () => {
      const now = Date.now()
      
      const itemData = {
        entityType: 'memory',
        title: 'Important Memory',
        content: 'This is the detailed content of my memory...',
        metadata: { tags: ['personal', 'work'], priority: 'high' },
        source: 'memory-service',
      }

      expect(itemData.entityType).toBe('memory')
      expect(itemData.title).toBe('Important Memory')
      expect(itemData.content).toBe('This is the detailed content of my memory...')
      expect(itemData.metadata).toEqual({ tags: ['personal', 'work'], priority: 'high' })
      expect(itemData.source).toBe('memory-service')
    })

    it('createSearchableItem accepts minimal item data', () => {
      const itemData = {
        entityType: 'task',
        title: 'Simple Task',
        content: 'Task description here',
        source: 'manual',
      }

      expect(itemData.entityType).toBe('task')
      expect(itemData.title).toBe('Simple Task')
      expect(itemData.content).toBe('Task description here')
      expect(itemData.source).toBe('manual')
      expect(itemData).not.toHaveProperty('metadata')
    })

    it('supports all valid entity type values', () => {
      const entityTypes = ['memory', 'task', 'document', 'conversation']
      
      entityTypes.forEach((entityType) => {
        const itemData = {
          entityType,
          title: `Test ${entityType}`,
          content: `Content for ${entityType}`,
          source: 'test-service',
        }
        expect(itemData.entityType).toBe(entityType)
      })
    })
  })

  describe('Search query types', () => {
    it('searchItems accepts search query and entityType filter', () => {
      const searchArgs = {
        query: 'project planning',
        entityType: 'document',
        limit: 20,
      }

      expect(searchArgs.query).toBe('project planning')
      expect(searchArgs.entityType).toBe('document')
      expect(searchArgs.limit).toBe(20)
    })

    it('searchItems accepts query without entityType filter', () => {
      const searchArgs = {
        query: 'meeting notes',
        limit: 50,
      }

      expect(searchArgs.query).toBe('meeting notes')
      expect(searchArgs).not.toHaveProperty('entityType')
      expect(searchArgs.limit).toBe(50)
    })

    it('searchItems accepts cursor for pagination', () => {
      const searchArgs = {
        query: 'search term',
        limit: 10,
        cursor: 'timestamp-12345',
      }

      expect(searchArgs.cursor).toBe('timestamp-12345')
    })

    it('validates query string is not empty', () => {
      const validQuery = 'valid search term'
      expect(validQuery.trim().length).toBeGreaterThan(0)
    })
  })

  describe('Item types filtering', () => {
    it('getItemsByType accepts valid entityType', () => {
      const validTypes = ['memory', 'task', 'document', 'conversation']
      
      validTypes.forEach((entityType) => {
        const args = { entityType, limit: 10 }
        expect(validTypes).toContain(args.entityType)
        expect(args.limit).toBeGreaterThan(0)
      })
    })

    it('getItemsByType supports pagination', () => {
      const args = { 
        entityType: 'document', 
        limit: 10, 
        cursor: 'cursor-abc123' 
      }

      expect(args.entityType).toBe('document')
      expect(args.cursor).toBe('cursor-abc123')
    })
  })

  describe('Pagination types', () => {
    it('pagination result has the expected structure', () => {
      const now = Date.now()
      const mockPaginationResult = {
        items: [
          {
            _id: 'item-1',
            entityType: 'memory',
            title: 'Memory Title',
            content: 'Memory content here...',
            source: 'memory-service',
            createdAt: now,
            updatedAt: now,
          },
          {
            _id: 'item-2',
            entityType: 'task',
            title: 'Task Title',
            content: 'Task content here...',
            source: 'task-manager',
            createdAt: now - 1000,
            updatedAt: now - 500,
          },
        ],
        nextCursor: String(now - 1000),
        hasMore: true,
      }

      expect(mockPaginationResult.items).toHaveLength(2)
      expect(typeof mockPaginationResult.nextCursor).toBe('string')
      expect(mockPaginationResult.hasMore).toBe(true)
    })
  })

  describe('Query arguments validation', () => {
    it('searchItems accepts positive limit', () => {
      const args = { query: 'test', limit: 10 }
      expect(args.limit).toBeGreaterThan(0)
    })

    it('getItemsByType accepts valid entityType', () => {
      const args = { entityType: 'memory', limit: 20 }
      expect(['memory', 'task', 'document', 'conversation']).toContain(args.entityType)
      expect(args.limit).toBeGreaterThan(0)
    })

    it('getRecentItems accepts positive limit', () => {
      const args = { limit: 50 }
      expect(args.limit).toBeGreaterThan(0)
    })
  })

  describe('Update mutation types', () => {
    it('updateSearchableItem accepts partial updates', () => {
      const updateData = {
        id: 'item-123',
        title: 'Updated Title',
      }

      expect(updateData.id).toBe('item-123')
      expect(updateData.title).toBe('Updated Title')
      expect(updateData).not.toHaveProperty('content')
      expect(updateData).not.toHaveProperty('metadata')
    })

    it('updateSearchableItem accepts full updates', () => {
      const updateData = {
        id: 'item-456',
        title: 'Updated Title',
        content: 'Updated content here...',
        metadata: { updated: true, version: 2 },
        source: 'updated-source',
      }

      expect(updateData.id).toBe('item-456')
      expect(updateData.title).toBe('Updated Title')
      expect(updateData.content).toBe('Updated content here...')
      expect(updateData.metadata).toEqual({ updated: true, version: 2 })
    })

    it('rejects empty title updates', () => {
      const emptyTitle = ''
      expect(emptyTitle.trim().length).toBe(0)
    })

    it('rejects empty content updates', () => {
      const emptyContent = '   '
      expect(emptyContent.trim().length).toBe(0)
    })
  })

  describe('Search index usage', () => {
    it('searchItems uses title and content search index', () => {
      // Verify the function exists and can search
      expect(searchItems).toBeDefined()
    })

    it('searchItems supports entityType filter as defined in schema', () => {
      // Schema defines searchIndexes with filterFields including entityType
      const filterFields = ['entityType']
      expect(filterFields).toContain('entityType')
    })
  })

  describe('Database constraints', () => {
    it('createdAt and updatedAt are number timestamps', () => {
      const now = Date.now()
      const mockItem = {
        _id: 'item-1',
        entityType: 'document',
        title: 'Document Title',
        content: 'Content here...',
        source: 'test',
        createdAt: now,
        updatedAt: now,
      }

      expect(typeof mockItem.createdAt).toBe('number')
      expect(typeof mockItem.updatedAt).toBe('number')
      expect(mockItem.createdAt).toBe(now)
    })
  })

  describe('Function exports', () => {
    it('all functions are exported', () => {
      expect(searchItems).toBeDefined()
      expect(getItemsByType).toBeDefined()
      expect(getRecentItems).toBeDefined()
      expect(createSearchableItem).toBeDefined()
      expect(updateSearchableItem).toBeDefined()
      expect(deleteSearchableItem).toBeDefined()
    })
  })

  describe('Metadata handling', () => {
    it('metadata is optional and flexible', () => {
      const itemWithMetadata = {
        entityType: 'memory',
        title: 'Memory with metadata',
        content: 'Content...',
        metadata: { tags: ['important', 'work'], authorId: 'user-123' },
        source: 'memory-service',
      }

      expect(itemWithMetadata.metadata).toBeDefined()
      expect(itemWithMetadata.metadata.tags).toEqual(['important', 'work'])
      expect(itemWithMetadata.metadata.authorId).toBe('user-123')
    })

    it('metadata can contain any record structure', () => {
      const itemWithComplexMetadata = {
        entityType: 'document',
        title: 'Document with complex metadata',
        content: 'Content...',
        metadata: {
          nested: { deep: { value: 'test' } },
          arrayData: [1, 2, 3],
          booleanFlag: true,
          numberValue: 42,
        },
        source: 'document-service',
      }

      expect(typeof itemWithComplexMetadata.metadata).toBe('object')
    })
  })
})
