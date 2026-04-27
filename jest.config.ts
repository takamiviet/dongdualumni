import type { Config } from 'jest'

const config: Config = {
  projects: [
    {
      displayName: 'node',
      testEnvironment: 'node',
      transform: { '^.+\\.tsx?$': ['ts-jest', {}] },
      testMatch: ['**/__tests__/**/*.test.ts'],
      moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
    },
    {
      displayName: 'jsdom',
      testEnvironment: 'jsdom',
      transform: { '^.+\\.tsx?$': ['ts-jest', {}] },
      testMatch: ['**/__tests__/**/*.test.tsx'],
      setupFilesAfterFramework: ['@testing-library/jest-dom'],
      moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
    },
  ],
}

export default config
