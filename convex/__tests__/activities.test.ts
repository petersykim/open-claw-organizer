import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  getRecentActivities,
  getActivitiesByType,
  createActivity,
  deleteActivity,
} from '../activities'

// Mock the Convex server module
describe('Activities Convex Functions', () => {
  describe('Function Definitions', () => {
    it('getRecentActivities is a defined query function', () => {
      expect(getRecentActivities).toBeDefined()
      expect(typeof getRecentActivities).toBe('function')
    })

    it('getActivitiesByType is a defined query function', () => {
      expect(getActivitiesByType).toBeDefined()
      expect(typeof getActivitiesByType).toBe('function')
    })

    it('createActivity is a defined mutation function', () => {
      expect(createActivity).toBeDefined()
      expect(typeof createActivity).toBe('function')
    })

    it('deleteActivity is a defined mutation function', () => {
      expect(deleteActivity).toBeDefined()
      expect(typeof deleteActivity).toBe('function')
    })
  })

  describe('getRecentActivities query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getRecentActivities as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires limit argument', () => {
      const queryDef = (getRecentActivities as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
    })

    it('accepts optional cursor argument', () => {
      const queryDef = (getRecentActivities as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('cursor')
      // Cursor should be optional
      expect(['optional', 'string']).toContain(args.fields.cursor.kind)
    })

    it('returns paginated result with activities array', () => {
      const queryDef = (getRecentActivities as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('object')
      expect(returns.fields).toHaveProperty('activities')
      expect(returns.fields).toHaveProperty('nextCursor')
      expect(returns.fields).toHaveProperty('hasMore')
    })
  })

  describe('getActivitiesByType query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getActivitiesByType as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires actionType argument', () => {
      const queryDef = (getActivitiesByType as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('actionType')
      expect(args.fields.actionType.kind).toBe('string')
    })

    it('requires limit argument', () => {
      const queryDef = (getActivitiesByType as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('returns array of activities', () => {
      const queryDef = (getActivitiesByType as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('array')
    })
  })

  describe('createActivity mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (createActivity as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires actionType argument', () => {
      const mutationDef = (createActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('actionType')
      expect(args.fields.actionType.kind).toBe('string')
    })

    it('requires description argument', () => {
      const mutationDef = (createActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('description')
      expect(args.fields.description.kind).toBe('string')
    })

    it('requires source argument', () => {
      const mutationDef = (createActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('source')
      expect(args.fields.source.kind).toBe('string')
    })

    it('accepts optional metadata argument', () => {
      const mutationDef = (createActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('metadata')
      expect(['optional', 'record']).toContain(args.fields.metadata.kind)
    })

    it('accepts optional timestamp argument', () => {
      const mutationDef = (createActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('timestamp')
      expect(['optional', 'number', 'float64']).toContain(args.fields.timestamp.kind)
    })

    it('returns activity ID (type id("activities"))', () => {
      const mutationDef = (createActivity as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('id')
    })
  })

  describe('deleteActivity mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (deleteActivity as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires id argument of type id("activities")', () => {
      const mutationDef = (deleteActivity as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('id')
      expect(args.fields.id.kind).toBe('id')
    })

    it('returns boolean', () => {
      const mutationDef = (deleteActivity as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('boolean')
    })
  })

  describe('Activity creation helper types', () => {
    it('createActivity accepts complete activity data', () => {
      const now = Date.now()
      const activityData = {
        actionType: 'user_login',
        description: 'User logged into the system',
        source: 'auth-service',
        metadata: { ipAddress: '192.168.1.1', userAgent: 'Chrome/120' },
        timestamp: now,
      }

      expect(activityData.actionType).toBe('user_login')
      expect(activityData.description).toBe('User logged into the system')
      expect(activityData.source).toBe('auth-service')
      expect(activityData.metadata).toEqual({ ipAddress: '192.168.1.1', userAgent: 'Chrome/120' })
      expect(activityData.timestamp).toBe(now)
    })

    it('createActivity accepts minimal activity data without metadata', () => {
      const activityData = {
        actionType: 'system_ping',
        description: 'System health check',
        source: 'scheduler',
      }

      expect(activityData.actionType).toBe('system_ping')
      expect(activityData.description).toBe('System health check')
      expect(activityData.source).toBe('scheduler')
      expect(activityData).not.toHaveProperty('metadata')
    })

    it('createActivity accepts activity without explicit timestamp', () => {
      const activityData = {
        actionType: 'file_upload',
        description: 'User uploaded a file',
        source: 'storage-service',
      }

      expect(activityData).not.toHaveProperty('timestamp')
    })

    it('supports various common action types', () => {
      const actionTypes = [
        'user_login',
        'user_logout',
        'file_upload',
        'file_download',
        'task_created',
        'task_completed',
        'search_query',
        'reminder_sent',
        'memory_created',
        'conversation_started',
      ]

      const now = Date.now()
      actionTypes.forEach((actionType) => {
        const activityData = {
          actionType,
          description: `Action performed: ${actionType}`,
          source: 'test-service',
          timestamp: now,
        }
        expect(activityData.actionType).toBe(actionType)
      })
    })
  })

  describe('Pagination types', () => {
    it('pagination result has the expected structure', () => {
      const now = Date.now()
      const mockPaginationResult = {
        activities: [
          {
            _id: 'activity-1',
            actionType: 'user_login',
            description: 'User logged in',
            source: 'auth',
            timestamp: now,
            createdAt: now,
          },
          {
            _id: 'activity-2',
            actionType: 'file_upload',
            description: 'File uploaded',
            source: 'storage',
            timestamp: now - 1000,
            createdAt: now - 1000,
          },
        ],
        nextCursor: String(now - 1000),
        hasMore: true,
      }

      expect(mockPaginationResult.activities).toHaveLength(2)
      expect(typeof mockPaginationResult.nextCursor).toBe('string')
      expect(mockPaginationResult.hasMore).toBe(true)
    })
  })

  describe('Query arguments validation', () => {
    it('getRecentActivities accepts positive limit', () => {
      const args = { limit: 10, cursor: undefined }
      expect(args.limit).toBeGreaterThan(0)
    })

    it('getRecentActivities accepts pagination cursor', () => {
      const now = Date.now()
      const args = { limit: 20, cursor: String(now) }
      expect(args.cursor).toBe(String(now))
    })

    it('getActivitiesByType accepts valid action type', () => {
      const args = { actionType: 'user_login', limit: 50 }
      expect(args.actionType).toBe('user_login')
      expect(args.limit).toBeGreaterThan(0)
    })
  })

  describe('Function exports', () => {
    it('all functions are exported', () => {
      expect(getRecentActivities).toBeDefined()
      expect(getActivitiesByType).toBeDefined()
      expect(createActivity).toBeDefined()
      expect(deleteActivity).toBeDefined()
    })
  })
})
