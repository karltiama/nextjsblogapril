const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    // Velite's generated content (see the "#site/content" path in tsconfig.json)
    '^#site/content$': '<rootDir>/.velite',
    // Handle module aliases (this will be automatically configured for you based on your tsconfig.json paths)
    '^@/components/(.*)$': '<rootDir>/components/$1',
    '^@/pages/(.*)$': '<rootDir>/pages/$1',
    '^@/(.*)$': '<rootDir>/$1',
  },
  testEnvironment: 'jest-environment-jsdom',
}

// next/jest skips transforming everything in node_modules except a few Next.js
// packages, and a pattern added through customJestConfig can't undo that. Some
// dependencies ship ES modules only, so they are listed here after next/jest
// has built its config.
const esmOnlyPackages = ['github-slugger']

module.exports = async () => {
  const config = await createJestConfig(customJestConfig)()
  config.transformIgnorePatterns = [
    `/node_modules/(?!(${[...esmOnlyPackages, 'geist', 'next/dist/client', 'next/dist/shared/lib'].join('|')})/)`,
    '^.+\\.module\\.(css|sass|scss)$',
  ]
  return config
}
