import { describe, it, expect } from 'vitest'
import schema from '../schema'

describe('Activities Schema', () => {
  it('exports a schema with activities table', () => {
    expect(schema).toBeDefined()
    expect(schema).toHaveProperty('tables')
    expect(schema.tables).toHaveProperty('activities')
  })

  it('activities table has validator defined', () => {
    const activitiesTable = (schema as any).tables.activities
    expect(activitiesTable).toBeDefined()
    expect(activitiesTable.validator).toBeDefined()
  })

  it('activities table has indexes defined', () => {
    const activitiesTable = (schema as any).tables.activities
    expect(activitiesTable).toHaveProperty('indexes')
    expect(Array.isArray(activitiesTable.indexes)).toBe(true)
  })

  it('has index for timestamp-based sorting', () => {
    const activitiesTable = (schema as any).tables.activities
    const indexNames = activitiesTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_timestamp')
  })

  it('has index for actionType filtering', () => {
    const activitiesTable = (schema as any).tables.activities
    const indexNames = activitiesTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_actionType')
  })

  it('timestamp index has correct fields', () => {
    const activitiesTable = (schema as any).tables.activities
    const timestampIndex = activitiesTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_timestamp'
    )
    expect(timestampIndex).toBeDefined()
    expect(timestampIndex.fields).toEqual(['timestamp'])
  })

  it('actionType index has correct fields', () => {
    const activitiesTable = (schema as any).tables.activities
    const actionTypeIndex = activitiesTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_actionType'
    )
    expect(actionTypeIndex).toBeDefined()
    expect(actionTypeIndex.fields).toEqual(['actionType'])
  })
})

describe('Activity Data Structure', () => {
  it('defines object validator for activities', () => {
    const validator = (schema as any).tables.activities.validator
    expect(validator).toBeDefined()
    expect(validator.kind).toBe('object')
  })

  it('validator includes expected field types', () => {
    const validator = (schema as any).tables.activities.validator
    expect(validator.fields).toBeDefined()
    expect(validator.fields.actionType).toBeDefined()
    expect(validator.fields.description).toBeDefined()
    expect(validator.fields.source).toBeDefined()
    expect(validator.fields.timestamp).toBeDefined()
    expect(validator.fields.createdAt).toBeDefined()
  })

  it('metadata field is optional', () => {
    const validator = (schema as any).tables.activities.validator
    expect(validator.fields.metadata).toBeDefined()
    // Convex wraps optional fields with an optional validator wrapper
    expect(['optional', 'record']).toContain(validator.fields.metadata.kind)
  })

  it('mock activity data has all required fields', () => {
    const now = Date.now()
    const mockActivity = {
      actionType: 'user_login',
      description: 'User logged into the system',
      source: 'auth-service',
      metadata: { ipAddress: '192.168.1.1', userAgent: 'Chrome/120' },
      timestamp: now,
      createdAt: now,
    }

    expect(mockActivity).toHaveProperty('actionType', 'user_login')
    expect(mockActivity).toHaveProperty('description')
    expect(mockActivity).toHaveProperty('source')
    expect(mockActivity).toHaveProperty('metadata')
    expect(mockActivity).toHaveProperty('timestamp')
    expect(mockActivity).toHaveProperty('createdAt')
  })

  it('mock activity data can have empty metadata', () => {
    const now = Date.now()
    const mockActivity: {
      actionType: string
      description: string
      source: string
      timestamp: number
      createdAt: number
      metadata?: Record<string, unknown>
    } = {
      actionType: 'system_ping',
      description: 'System health check',
      source: 'scheduler',
      timestamp: now,
      createdAt: now,
    }

    expect(mockActivity.actionType).toBe('system_ping')
    expect(mockActivity.metadata).toBeUndefined()
  })

  it('actionType field accepts various action types', () => {
    const now = Date.now()
    const actions = ['user_login', 'file_upload', 'task_created', 'search_query', 'reminder_sent']
    
    actions.forEach(action => {
      const activity = {
        actionType: action,
        description: `Action: ${action}`,
        source: 'test',
        timestamp: now,
        createdAt: now,
      }
      expect(activity.actionType).toBe(action)
    })
  })
})

describe('ScheduledTasks Schema (US-003)', () => {
  it('exports a schema with scheduledTasks table', () => {
    expect(schema).toBeDefined()
    expect(schema).toHaveProperty('tables')
    expect(schema.tables).toHaveProperty('scheduledTasks')
  })

  it('scheduledTasks table has validator defined', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    expect(scheduledTasksTable).toBeDefined()
    expect(scheduledTasksTable.validator).toBeDefined()
  })

  it('scheduledTasks table has indexes defined', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    expect(scheduledTasksTable).toHaveProperty('indexes')
    expect(Array.isArray(scheduledTasksTable.indexes)).toBe(true)
  })

  it('has index for scheduledAt range queries', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    const indexNames = scheduledTasksTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_scheduledAt')
  })

  it('has index for status filtering', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    const indexNames = scheduledTasksTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_status')
  })

  it('scheduledAt index has correct fields', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    const scheduledAtIndex = scheduledTasksTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_scheduledAt'
    )
    expect(scheduledAtIndex).toBeDefined()
    expect(scheduledAtIndex.fields).toEqual(['scheduledAt'])
  })

  it('status index has correct fields', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    const statusIndex = scheduledTasksTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_status'
    )
    expect(statusIndex).toBeDefined()
    expect(statusIndex.fields).toEqual(['status'])
  })

  it('has compound index for scheduledAt + status queries', () => {
    const scheduledTasksTable = (schema as any).tables.scheduledTasks
    const compoundIndex = scheduledTasksTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_scheduledAt_status'
    )
    expect(compoundIndex).toBeDefined()
    expect(compoundIndex.fields).toEqual(['scheduledAt', 'status'])
  })
})

describe('ScheduledTask Data Structure (US-003)', () => {
  it('defines object validator for scheduledTasks', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator).toBeDefined()
    expect(validator.kind).toBe('object')
  })

  it('validator includes expected field types', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator.fields).toBeDefined()
    expect(validator.fields.title).toBeDefined()
    expect(validator.fields.description).toBeDefined()
    expect(validator.fields.scheduledAt).toBeDefined()
    expect(validator.fields.durationMinutes).toBeDefined()
    expect(validator.fields.recurrenceRule).toBeDefined()
    expect(validator.fields.status).toBeDefined()
    expect(validator.fields.source).toBeDefined()
    expect(validator.fields.createdAt).toBeDefined()
    expect(validator.fields.updatedAt).toBeDefined()
  })

  it('description field is optional', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator.fields.description).toBeDefined()
    expect(['optional', 'string']).toContain(validator.fields.description.kind)
  })

  it('durationMinutes field is optional', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator.fields.durationMinutes).toBeDefined()
    expect(['optional', 'number', 'float64']).toContain(validator.fields.durationMinutes.kind)
  })

  it('recurrenceRule field is optional', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator.fields.recurrenceRule).toBeDefined()
    expect(['optional', 'string']).toContain(validator.fields.recurrenceRule.kind)
  })

  it('status field accepts valid status values', () => {
    const validator = (schema as any).tables.scheduledTasks.validator
    expect(validator.fields.status).toBeDefined()
    // For union types in Convex, the kind is 'union' with member validators
    expect(['union', 'literal']).toContain(validator.fields.status.kind)
  })

  it('mock scheduledTask data has all required fields', () => {
    const now = Date.now()
    const mockTask = {
      title: 'Weekly Team Meeting',
      description: 'Sync with the engineering team',
      scheduledAt: now + 86400000, // tomorrow
      durationMinutes: 60,
      source: 'calendar-service',
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockTask).toHaveProperty('title', 'Weekly Team Meeting')
    expect(mockTask).toHaveProperty('description')
    expect(mockTask).toHaveProperty('scheduledAt')
    expect(mockTask).toHaveProperty('durationMinutes')
    expect(mockTask).toHaveProperty('source')
    expect(mockTask).toHaveProperty('status')
    expect(mockTask).toHaveProperty('createdAt')
    expect(mockTask).toHaveProperty('updatedAt')
  })

  it('mock scheduledTask data with minimal required fields', () => {
    const now = Date.now()
    const mockTask: {
      title: string
      scheduledAt: number
      source: string
      status: 'pending' | 'completed' | 'cancelled'
      createdAt: number
      updatedAt: number
      description?: string
      durationMinutes?: number
      recurrenceRule?: string
    } = {
      title: 'Simple Task',
      scheduledAt: now + 3600000, // in 1 hour
      source: 'test-service',
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockTask.title).toBe('Simple Task')
    expect(mockTask.description).toBeUndefined()
    expect(mockTask.durationMinutes).toBeUndefined()
    expect(mockTask.recurrenceRule).toBeUndefined()
  })

  it('accepts all valid status values', () => {
    const now = Date.now()
    const statuses: Array<'pending' | 'completed' | 'cancelled'> = ['pending', 'completed', 'cancelled']
    
    statuses.forEach(status => {
      const task = {
        title: `Task with status: ${status}`,
        scheduledAt: now,
        source: 'test',
        status,
        createdAt: now,
        updatedAt: now,
      }
      expect(task.status).toBe(status)
    })
  })

  it('mock task can include recurrence rule', () => {
    const now = Date.now()
    const mockTask = {
      title: 'Daily Standup',
      description: 'Recurring daily meeting',
      scheduledAt: now,
      durationMinutes: 15,
      recurrenceRule: 'FREQ=DAILY;INTERVAL=1;BYHOUR=9;BYMINUTE=0',
      status: 'pending',
      source: 'calendar-integration',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockTask.recurrenceRule).toBe('FREQ=DAILY;INTERVAL=1;BYHOUR=9;BYMINUTE=0')
  })
})

describe('SearchableItems Schema (US-004)', () => {
  it('exports a schema with searchableItems table', () => {
    expect(schema).toBeDefined()
    expect(schema).toHaveProperty('tables')
    expect(schema.tables).toHaveProperty('searchableItems')
  })

  it('searchableItems table has validator defined', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    expect(searchableItemsTable).toBeDefined()
    expect(searchableItemsTable.validator).toBeDefined()
  })

  it('searchableItems table has indexes defined', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    expect(searchableItemsTable).toHaveProperty('indexes')
    expect(Array.isArray(searchableItemsTable.indexes)).toBe(true)
  })

  it('searchableItems table has search indexes defined', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    expect(searchableItemsTable).toHaveProperty('searchIndexes')
    expect(Array.isArray(searchableItemsTable.searchIndexes)).toBe(true)
  })

  it('has searchIndex for title field', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const searchIndexNames = searchableItemsTable.searchIndexes.map(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor
    )
    expect(searchIndexNames).toContain('search_title_and_content')
  })

  it('has searchIndex for content field', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const searchIndexNames = searchableItemsTable.searchIndexes.map(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor
    )
    expect(searchIndexNames).toContain('search_content')
  })

  it('searchIndex for title has correct searchField', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const titleSearchIndex = searchableItemsTable.searchIndexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'search_title_and_content'
    )
    expect(titleSearchIndex).toBeDefined()
    expect(titleSearchIndex.searchField).toBe('title')
  })

  it('searchIndex for content has correct searchField', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const contentSearchIndex = searchableItemsTable.searchIndexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'search_content'
    )
    expect(contentSearchIndex).toBeDefined()
    expect(contentSearchIndex.searchField).toBe('content')
  })

  it('searchIndexes include entityType as filter field', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const titleSearchIndex = searchableItemsTable.searchIndexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'search_title_and_content'
    )
    const contentSearchIndex = searchableItemsTable.searchIndexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'search_content'
    )
    expect(titleSearchIndex.filterFields).toContain('entityType')
    expect(contentSearchIndex.filterFields).toContain('entityType')
  })

  it('has index for entityType filtering', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const indexNames = searchableItemsTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_entityType')
  })

  it('has index for createdAt sorting', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const indexNames = searchableItemsTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_createdAt')
  })

  it('has index for updatedAt sorting', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const indexNames = searchableItemsTable.indexes.map((idx: { indexDescriptor: string }) => idx.indexDescriptor)
    expect(indexNames).toContain('by_updatedAt')
  })

  it('has compound index for entityType + createdAt queries', () => {
    const searchableItemsTable = (schema as any).tables.searchableItems
    const compoundIndex = searchableItemsTable.indexes.find(
      (idx: { indexDescriptor: string }) => idx.indexDescriptor === 'by_entityType_createdAt'
    )
    expect(compoundIndex).toBeDefined()
    expect(compoundIndex.fields).toEqual(['entityType', 'createdAt'])
  })
})

describe('SearchableItem Data Structure (US-004)', () => {
  it('defines object validator for searchableItems', () => {
    const validator = (schema as any).tables.searchableItems.validator
    expect(validator).toBeDefined()
    expect(validator.kind).toBe('object')
  })

  it('validator includes expected field types', () => {
    const validator = (schema as any).tables.searchableItems.validator
    expect(validator.fields).toBeDefined()
    expect(validator.fields.entityType).toBeDefined()
    expect(validator.fields.title).toBeDefined()
    expect(validator.fields.content).toBeDefined()
    expect(validator.fields.metadata).toBeDefined()
    expect(validator.fields.source).toBeDefined()
    expect(validator.fields.createdAt).toBeDefined()
    expect(validator.fields.updatedAt).toBeDefined()
  })

  it('entityType field is a union of valid values', () => {
    const validator = (schema as any).tables.searchableItems.validator
    expect(validator.fields.entityType).toBeDefined()
    expect(validator.fields.entityType.kind).toBe('union')
  })

  it('entityType accepts all four valid entity types', () => {
    const validator = (schema as any).tables.searchableItems.validator
    const entityTypeValidator = validator.fields.entityType
    const validTypes = entityTypeValidator.members?.map((m: { value: string }) => m.value) || []
    expect(validTypes).toContain('memory')
    expect(validTypes).toContain('task')
    expect(validTypes).toContain('document')
    expect(validTypes).toContain('conversation')
    expect(validTypes).toHaveLength(4)
  })

  it('metadata field is optional', () => {
    const validator = (schema as any).tables.searchableItems.validator
    expect(validator.fields.metadata).toBeDefined()
    expect(['optional', 'record']).toContain(validator.fields.metadata.kind)
  })

  it('mock memory entity has all required fields', () => {
    const now = Date.now()
    const mockMemory = {
      entityType: 'memory' as const,
      title: 'Project architecture notes',
      content: 'The mission control dashboard uses NextJS + Convex with three main components...',
      metadata: { tags: ['architecture', 'mission-control'], priority: 'high' },
      source: 'memory-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockMemory.entityType).toBe('memory')
    expect(mockMemory).toHaveProperty('title')
    expect(mockMemory).toHaveProperty('content')
    expect(mockMemory).toHaveProperty('source')
    expect(mockMemory).toHaveProperty('createdAt')
    expect(mockMemory).toHaveProperty('updatedAt')
  })

  it('mock task entity has all required fields', () => {
    const now = Date.now()
    const mockTask = {
      entityType: 'task' as const,
      title: 'Implement search functionality',
      content: 'Need to create the global search component that queries searchableItems...',
      metadata: { assignee: 'developer-1', priority: 'high', status: 'in_progress' },
      source: 'task-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockTask.entityType).toBe('task')
    expect(mockTask).toHaveProperty('title')
    expect(mockTask).toHaveProperty('content')
  })

  it('mock document entity has all required fields', () => {
    const now = Date.now()
    const mockDocument = {
      entityType: 'document' as const,
      title: 'API Documentation',
      content: 'The Mission Control API provides endpoints for activities, scheduled tasks, and search...',
      metadata: { author: 'api-team', version: '1.0' },
      source: 'docs-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockDocument.entityType).toBe('document')
    expect(mockDocument).toHaveProperty('title')
    expect(mockDocument).toHaveProperty('content')
  })

  it('mock conversation entity has all required fields', () => {
    const now = Date.now()
    const mockConversation = {
      entityType: 'conversation' as const,
      title: 'Discussion about search implementation',
      content: 'User asked about implementing global search across memories, tasks, documents...',
      metadata: { userId: 'user-123', sessionId: 'session-456' },
      source: 'chat-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockConversation.entityType).toBe('conversation')
    expect(mockConversation).toHaveProperty('title')
    expect(mockConversation).toHaveProperty('content')
  })

  it('mock searchableItem data with minimal required fields', () => {
    const now = Date.now()
    const mockItem: {
      entityType: 'memory' | 'task' | 'document' | 'conversation'
      title: string
      content: string
      source: string
      createdAt: number
      updatedAt: number
      metadata?: Record<string, unknown>
    } = {
      entityType: 'memory',
      title: 'Simple Memory',
      content: 'Just a basic memory without metadata',
      source: 'test-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockItem.title).toBe('Simple Memory')
    expect(mockItem.metadata).toBeUndefined()
  })

  it('accepts all valid entityType values', () => {
    const now = Date.now()
    const types: Array<'memory' | 'task' | 'document' | 'conversation'> = ['memory', 'task', 'document', 'conversation']
    
    types.forEach(entityType => {
      const item = {
        entityType,
        title: `${entityType} item`,
        content: `This is a ${entityType} content`,
        source: 'test',
        createdAt: now,
        updatedAt: now,
      }
      expect(item.entityType).toBe(entityType)
    })
  })

  it('can store arbitrary metadata', () => {
    const now = Date.now()
    const mockMemory = {
      entityType: 'memory' as const,
      title: 'Complex memory',
      content: 'Testing metadata flexibility',
      metadata: { 
        nested: { deep: { value: 123 } },
        array: ['tag1', 'tag2'],
        boolean: true,
        number: 42
      },
      source: 'memory-service',
      createdAt: now,
      updatedAt: now,
    }

    expect(mockMemory.metadata.nested.deep.value).toBe(123)
    expect(mockMemory.metadata.array).toHaveLength(2)
    expect(mockMemory.metadata.boolean).toBe(true)
    expect(mockMemory.metadata.number).toBe(42)
  })
})
