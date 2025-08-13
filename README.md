# Backend Component

A Node.js TypeScript backend project with Express, ESLint, Jest testing, and development tools.

## Features

- 🚀 **Node.js** with **TypeScript** support
- 🌐 **Express.js** web framework
- 🧪 **Jest** testing framework
- 📝 **ESLint** for code quality
- 🔄 **Hot reload** during development
- 📦 **Modern ES2022** features

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd backend-component
```

2. Install dependencies:
```bash
npm install
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project for production
- `npm start` - Start the production server
- `npm test` - Run tests
- `npm run lint` - Check code quality
- `npm run lint:fix` - Fix linting issues automatically
- `npm run clean` - Remove build artifacts

## Development

Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot reload enabled.

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint

## Testing

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

## Building for Production

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Project Structure

```
backend-component/
├── src/
│   ├── __tests__/
│   │   └── index.test.ts
│   └── index.ts
├── .eslintrc.js
├── .gitignore
├── jest.config.js
├── package.json
├── README.md
└── tsconfig.json
```

## Configuration Files

- **`tsconfig.json`** - TypeScript compiler options
- **`.eslintrc.js`** - ESLint rules and configuration
- **`jest.config.js`** - Jest testing configuration
- **`package.json`** - Project dependencies and scripts

## Adding New Dependencies

For production dependencies:
```bash
npm install <package-name>
```

For development dependencies:
```bash
npm install --save-dev <package-name>
```

## Contributing

1. Follow the ESLint rules
2. Write tests for new features
3. Ensure all tests pass before committing

## License

MIT 