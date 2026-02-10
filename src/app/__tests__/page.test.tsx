import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from '../page'
import tsconfig from '../../../tsconfig.json'
import pkg from '../../../package.json'

describe('Home Page', () => {
  it('renders Hello World heading', () => {
    render(<Home />)
    expect(screen.getByText('Hello World')).toBeDefined()
  })

  it('renders Mission Control Dashboard subtitle', () => {
    render(<Home />)
    expect(screen.getByText('OpenClaw Mission Control Dashboard')).toBeDefined()
  })

  it('renders setup complete message', () => {
    render(<Home />)
    expect(screen.getByText(/NextJS \+ Convex setup complete!/)).toBeDefined()
  })
})

describe('Project Setup', () => {
  it('has TypeScript configuration', () => {
    expect(tsconfig).toBeDefined()
    expect(tsconfig.compilerOptions).toBeDefined()
    expect(tsconfig.compilerOptions.strict).toBe(true)
  })

  it('has package.json with convex dependency', () => {
    expect(pkg.dependencies).toBeDefined()
    expect(pkg.dependencies.convex).toBeDefined()
  })
})
