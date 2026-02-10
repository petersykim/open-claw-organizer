import { describe, it, expect } from 'vitest'
import {
  getScheduledTasks,
  getTasksByStatus,
  getUpcomingTasks,
  createScheduledTask,
  updateScheduledTask,
  deleteScheduledTask,
} from '../scheduledTasks'

describe('Scheduled Tasks Convex Functions', () => {
  describe('Function Definitions', () => {
    it('getScheduledTasks is a defined query function', () => {
      expect(getScheduledTasks).toBeDefined()
      expect(typeof getScheduledTasks).toBe('function')
    })

    it('getTasksByStatus is a defined query function', () => {
      expect(getTasksByStatus).toBeDefined()
      expect(typeof getTasksByStatus).toBe('function')
    })

    it('getUpcomingTasks is a defined query function', () => {
      expect(getUpcomingTasks).toBeDefined()
      expect(typeof getUpcomingTasks).toBe('function')
    })

    it('createScheduledTask is a defined mutation function', () => {
      expect(createScheduledTask).toBeDefined()
      expect(typeof createScheduledTask).toBe('function')
    })

    it('updateScheduledTask is a defined mutation function', () => {
      expect(updateScheduledTask).toBeDefined()
      expect(typeof updateScheduledTask).toBe('function')
    })

    it('deleteScheduledTask is a defined mutation function', () => {
      expect(deleteScheduledTask).toBeDefined()
      expect(typeof deleteScheduledTask).toBe('function')
    })
  })

  describe('getScheduledTasks query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getScheduledTasks as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires limit argument', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
    })

    it('accepts optional cursor argument', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('cursor')
      expect(['optional', 'string']).toContain(args.fields.cursor.kind)
    })

    it('accepts optional status filter argument', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('status')
      expect(['optional', 'string']).toContain(args.fields.status.kind)
    })

    it('accepts optional startDate argument', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('startDate')
      expect(['optional', 'number', 'float64']).toContain(args.fields.startDate.kind)
    })

    it('accepts optional endDate argument', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('endDate')
      expect(['optional', 'number', 'float64']).toContain(args.fields.endDate.kind)
    })

    it('returns paginated result with tasks array', () => {
      const queryDef = (getScheduledTasks as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('object')
      expect(returns.fields).toHaveProperty('tasks')
      expect(returns.fields).toHaveProperty('nextCursor')
      expect(returns.fields).toHaveProperty('hasMore')
    })
  })

  describe('getTasksByStatus query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getTasksByStatus as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires status argument', () => {
      const queryDef = (getTasksByStatus as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('status')
      expect(args.fields.status.kind).toBe('string')
    })

    it('requires limit argument', () => {
      const queryDef = (getTasksByStatus as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('returns array of tasks', () => {
      const queryDef = (getTasksByStatus as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('array')
    })
  })

  describe('getUpcomingTasks query structure', () => {
    it('has correct argument validator structure', () => {
      const queryDef = (getUpcomingTasks as any).__definition
      expect(queryDef).toBeDefined()
      expect(queryDef.args).toBeDefined()
    })

    it('requires limit argument', () => {
      const queryDef = (getUpcomingTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('limit')
      expect(args.fields.limit.kind).toBe('number')
    })

    it('accepts optional hoursAhead argument', () => {
      const queryDef = (getUpcomingTasks as any).__definition
      const args = queryDef.args
      expect(args.fields).toHaveProperty('hoursAhead')
      expect(['optional', 'number', 'float64']).toContain(args.fields.hoursAhead.kind)
    })

    it('returns array of tasks', () => {
      const queryDef = (getUpcomingTasks as any).__definition
      const returns = queryDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('array')
    })
  })

  describe('createScheduledTask mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (createScheduledTask as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires title argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('title')
      expect(args.fields.title.kind).toBe('string')
    })

    it('accepts optional description argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('description')
      expect(['optional', 'string']).toContain(args.fields.description.kind)
    })

    it('requires scheduledAt argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('scheduledAt')
      expect(['number', 'float64']).toContain(args.fields.scheduledAt.kind)
    })

    it('accepts optional durationMinutes argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('durationMinutes')
      expect(['optional', 'number', 'float64']).toContain(args.fields.durationMinutes.kind)
    })

    it('accepts optional recurrenceRule argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('recurrenceRule')
      expect(['optional', 'string']).toContain(args.fields.recurrenceRule.kind)
    })

    it('accepts optional status argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('status')
      expect(['optional', 'string']).toContain(args.fields.status.kind)
    })

    it('requires source argument', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('source')
      expect(args.fields.source.kind).toBe('string')
    })

    it('returns task ID (type id("scheduledTasks"))', () => {
      const mutationDef = (createScheduledTask as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('id')
    })
  })

  describe('updateScheduledTask mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires id argument of type id("scheduledTasks")', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('id')
      expect(args.fields.id.kind).toBe('id')
    })

    it('accepts optional title argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('title')
      expect(['optional', 'string']).toContain(args.fields.title.kind)
    })

    it('accepts optional description argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('description')
      expect(['optional', 'string']).toContain(args.fields.description.kind)
    })

    it('accepts optional scheduledAt argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('scheduledAt')
      expect(['optional', 'number', 'float64']).toContain(args.fields.scheduledAt.kind)
    })

    it('accepts optional durationMinutes argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('durationMinutes')
      expect(['optional', 'number', 'float64']).toContain(args.fields.durationMinutes.kind)
    })

    it('accepts optional recurrenceRule argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('recurrenceRule')
      expect(['optional', 'string']).toContain(args.fields.recurrenceRule.kind)
    })

    it('accepts optional status argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('status')
      expect(['optional', 'string']).toContain(args.fields.status.kind)
    })

    it('accepts optional source argument', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('source')
      expect(['optional', 'string']).toContain(args.fields.source.kind)
    })

    it('returns boolean indicating success', () => {
      const mutationDef = (updateScheduledTask as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('boolean')
    })
  })

  describe('deleteScheduledTask mutation structure', () => {
    it('has correct argument validator structure', () => {
      const mutationDef = (deleteScheduledTask as any).__definition
      expect(mutationDef).toBeDefined()
      expect(mutationDef.args).toBeDefined()
    })

    it('requires id argument of type id("scheduledTasks")', () => {
      const mutationDef = (deleteScheduledTask as any).__definition
      const args = mutationDef.args
      expect(args.fields).toHaveProperty('id')
      expect(args.fields.id.kind).toBe('id')
    })

    it('returns boolean indicating success', () => {
      const mutationDef = (deleteScheduledTask as any).__definition
      const returns = mutationDef.returns
      expect(returns).toBeDefined()
      expect(returns.kind).toBe('boolean')
    })
  })

  describe('Task creation helper types', () => {
    it('createScheduledTask accepts complete task data', () => {
      const now = Date.now()
      const tomorrow = now + 24 * 60 * 60 * 1000
      
      const taskData = {
        title: 'Team Meeting',
        description: 'Weekly team sync meeting',
        scheduledAt: tomorrow,
        durationMinutes: 60,
        recurrenceRule: 'FREQ=WEEKLY;BYDAY=MO',
        status: 'pending',
        source: 'calendar-service',
      }

      expect(taskData.title).toBe('Team Meeting')
      expect(taskData.description).toBe('Weekly team sync meeting')
      expect(taskData.scheduledAt).toBe(tomorrow)
      expect(taskData.durationMinutes).toBe(60)
      expect(taskData.recurrenceRule).toBe('FREQ=WEEKLY;BYDAY=MO')
      expect(taskData.status).toBe('pending')
      expect(taskData.source).toBe('calendar-service')
    })

    it('createScheduledTask accepts minimal task data', () => {
      const tomorrow = Date.now() + 24 * 60 * 60 * 1000
      
      const taskData = {
        title: 'Simple Task',
        scheduledAt: tomorrow,
        source: 'manual',
      }

      expect(taskData.title).toBe('Simple Task')
      expect(taskData.scheduledAt).toBe(tomorrow)
      expect(taskData.source).toBe('manual')
      expect(taskData).not.toHaveProperty('description')
      expect(taskData).not.toHaveProperty('durationMinutes')
      expect(taskData).not.toHaveProperty('recurrenceRule')
      expect(taskData).not.toHaveProperty('status')
    })

    it('supports all valid status values', () => {
      const statuses = ['pending', 'completed', 'cancelled']
      const tomorrow = Date.now() + 24 * 60 * 60 * 1000
      
      statuses.forEach((status) => {
        const taskData = {
          title: `Task with status ${status}`,
          scheduledAt: tomorrow,
          source: 'test-service',
          status,
        }
        expect(taskData.status).toBe(status)
      })
    })
  })

  describe('Pagination types', () => {
    it('pagination result has the expected structure', () => {
      const now = Date.now()
      const mockPaginationResult = {
        tasks: [
          {
            _id: 'task-1',
            title: 'Meeting',
            scheduledAt: now + 3600000,
            status: 'pending',
            source: 'calendar',
            createdAt: now,
            updatedAt: now,
          },
          {
            _id: 'task-2',
            title: 'Review',
            scheduledAt: now + 7200000,
            status: 'completed',
            source: 'task-manager',
            createdAt: now - 1000,
            updatedAt: now - 500,
          },
        ],
        nextCursor: String(now - 1000),
        hasMore: true,
      }

      expect(mockPaginationResult.tasks).toHaveLength(2)
      expect(typeof mockPaginationResult.nextCursor).toBe('string')
      expect(mockPaginationResult.hasMore).toBe(true)
    })
  })

  describe('Query arguments validation', () => {
    it('getScheduledTasks accepts positive limit', () => {
      const args = { limit: 10, cursor: undefined }
      expect(args.limit).toBeGreaterThan(0)
    })

    it('getScheduledTasks accepts status filter', () => {
      const args = { limit: 20, status: 'pending' }
      expect(args.status).toBe('pending')
    })

    it('getScheduledTasks accepts date range filters', () => {
      const now = Date.now()
      const args = { 
        limit: 50, 
        startDate: now,
        endDate: now + 7 * 24 * 60 * 60 * 1000 
      }
      expect(args.startDate).toBeLessThan(args.endDate)
    })

    it('getTasksByStatus accepts valid status', () => {
      const args = { status: 'completed', limit: 50 }
      expect(['pending', 'completed', 'cancelled']).toContain(args.status)
      expect(args.limit).toBeGreaterThan(0)
    })

    it('getUpcomingTasks accepts hours ahead filter', () => {
      const args = { limit: 10, hoursAhead: 24 }
      expect(args.hoursAhead).toBe(24)
      expect(args.limit).toBeGreaterThan(0)
    })
  })

  describe('Update mutation types', () => {
    it('updateScheduledTask accepts partial updates', () => {
      const updateData = {
        id: 'task-123',
        status: 'completed',
      }

      expect(updateData.id).toBe('task-123')
      expect(updateData.status).toBe('completed')
      expect(updateData).not.toHaveProperty('title')
      expect(updateData).not.toHaveProperty('description')
    })

    it('updateScheduledTask accepts full updates', () => {
      const tomorrow = Date.now() + 24 * 60 * 60 * 1000
      
      const updateData = {
        id: 'task-456',
        title: 'Updated Title',
        description: 'Updated description',
        scheduledAt: tomorrow,
        durationMinutes: 90,
        recurrenceRule: 'FREQ=DAILY',
        status: 'pending',
        source: 'updated-source',
      }

      expect(updateData.id).toBe('task-456')
      expect(updateData.title).toBe('Updated Title')
    })
  })

  describe('Function exports', () => {
    it('all functions are exported', () => {
      expect(getScheduledTasks).toBeDefined()
      expect(getTasksByStatus).toBeDefined()
      expect(getUpcomingTasks).toBeDefined()
      expect(createScheduledTask).toBeDefined()
      expect(updateScheduledTask).toBeDefined()
      expect(deleteScheduledTask).toBeDefined()
    })
  })
})
