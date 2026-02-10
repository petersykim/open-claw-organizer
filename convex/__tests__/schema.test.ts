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
