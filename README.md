# Jest TypeScript Testing

A fully configured Jest and TypeScript testing setup.

## Project Structure

```
testharness/
├── src/                 # Source code
│   └── calculator.ts   # Example utility file
├── __tests__/          # Test files
│   └── calculator.test.ts
├── jest.config.js      # Jest configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Project dependencies
└── README.md
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Build

```bash
npm run build
```

This compiles TypeScript files from `src/` to JavaScript in the `dist/` directory.

## Configuration Files

- **jest.config.js** - Jest configuration with ts-jest preset
- **tsconfig.json** - TypeScript compiler options
- **package.json** - Project dependencies and scripts

## Example Tests

The project includes example tests for a calculator utility in `__tests__/calculator.test.ts`. You can use these as a reference for writing your own tests.

## Jest Features Included

- ✅ TypeScript support via `ts-jest`
- ✅ Test coverage reporting
- ✅ Watch mode for development
- ✅ Coverage thresholds
- ✅ Node test environment

## Next Steps

1. Add your source code to the `src/` directory
2. Write tests in `__tests__/` directory
3. Run `npm test` to execute tests
