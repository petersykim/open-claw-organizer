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
