# URL Shortener Service

A high-performance, production-ready URL shortening service built with Node.js, TypeScript, Express, and Redis. Features intelligent caching, input validation, and RESTful API design.

## 🚀 Features

- **🔗 URL Shortening** - Convert long URLs to short, shareable links
- **⚡ High Performance** - Redis caching with intelligent TTL management
- **🔄 Smart Caching** - ETag-based revalidation and conditional requests
- **🛡️ Input Validation** - Comprehensive URL validation and sanitization
- **📱 RESTful API** - Clean, intuitive API endpoints
- **🧪 TypeScript** - Full type safety and modern ES2022 features
- **📊 Monitoring** - Comprehensive logging and error handling
- **🚀 Production Ready** - Optimized for high-traffic scenarios

## 🏗️ Architecture

- **Framework**: Express.js with TypeScript
- **Cache**: Redis with configurable TTL
- **Database**: Redis (with future database integration planned)
- **Testing**: Jest testing framework
- **Code Quality**: ESLint with TypeScript rules
- **Build**: Modern ES2022 features

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **Redis** server running
- **npm** or **yarn**

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd backend-component
npm install
```

### 2. Environment Setup
Create a `.env` file:
```env
# Server Configuration
PORT=3000
SERVER_DOMAIN=http://localhost:3000

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Cache TTL (in seconds)
CACHE_TTL_SHORT_URL=2592000    # 30 days
CACHE_TTL_LONG_URL=2592000     # 30 days
CACHE_TTL_COUNTER=31536000     # 1 year
```

### 3. Start Redis
```bash
# macOS (using Homebrew)
brew services start redis

# Ubuntu/Debian
sudo systemctl start redis

# Docker
docker run -d -p 6379:6379 redis:alpine
```

### 4. Start the Service
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

The service will be available at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/url
```

### Endpoints

#### 1. Create Short URL
**POST** `/shorten`

Creates a new short URL from a long URL.

**Request Body:**
```json
{
  "url": "https://www.example.com/very-long-url-that-needs-to-be-shortened"
}
```

**Response:**
```json
{
  "shortUrl": "abc123",
  "originalUrl": "https://www.example.com/very-long-url-that-needs-to-be-shortened",
  "message": "URL shortened successfully"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/url/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.example.com/very-long-url"}'
```

#### 2. Redirect to Long URL
**GET** `/:shortCode`

Redirects to the original long URL using the short code.

**Response:**
- **302 Found** - Redirects to long URL
- **404 Not Found** - Short code doesn't exist
- **400 Bad Request** - Invalid short code

**Example:**
```bash
curl -I http://localhost:3000/url/abc123
```

## 🔧 Configuration

### Cache TTL Settings

| Cache Type | Default TTL | Environment Variable |
|------------|-------------|---------------------|
| **Short URLs** | 30 days | `CACHE_TTL_SHORT_URL` |
| **Long URLs** | 30 days | `CACHE_TTL_LONG_URL` |
| **Counter** | 1 year | `CACHE_TTL_COUNTER` |
| **404 Errors** | 5 minutes | Hardcoded |
| **Success Responses** | 1 hour | Hardcoded |

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 3000 | Server port |
| `SERVER_DOMAIN` | http://localhost:3000 | Server domain for URL generation |
| `REDIS_HOST` | localhost | Redis server host |
| `REDIS_PORT` | 6379 | Redis server port |
| `REDIS_PASSWORD` | - | Redis password (if required) |

## 🧪 Testing

### Run Tests
```bash
# All tests
npm test

# Tests with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

### Test Coverage
The test suite covers:
- ✅ URL validation
- ✅ Cache headers
- ✅ Error handling
- ✅ Redis operations
- ✅ API endpoints

## 📁 Project Structure

```
backend-component/
├── src/
│   ├── controllers/
│   │   └── url.controller.ts      # URL shortening logic
│   ├── services/
│   │   └── url.service.ts         # Business logic
│   ├── utils/
│   │   ├── helper.ts              # Base62 encoding
│   │   ├── redis.utils.ts         # Redis operations
│   │   └── constants.ts           # Configuration constants
│   ├── decorators/
│   │   ├── controller.decorator.ts # Controller decorator
│   │   └── route.decorator.ts     # Route decorator
│   ├── routes/
│   │   └── index.ts               # Route registration
│   └── index.ts                   # Application entry point
├── .eslintrc.js                   # ESLint configuration
├── jest.config.js                 # Jest configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🚀 Performance Features

### Intelligent Caching
- **ETag-based revalidation** - 304 responses for unchanged content
- **Conditional requests** - `If-None-Match` header support
- **Configurable TTL** - Different cache times for different content types
- **No-cache for errors** - Prevents caching of error responses

### Redis Optimization
- **Connection pooling** - Efficient Redis connections
- **TTL management** - Automatic expiration of cached data
- **Error handling** - Graceful fallbacks for Redis failures

## 🔒 Security Features

- **Input sanitization** - Trims and validates all inputs
- **URL validation** - Only allows HTTP/HTTPS URLs
- **Rate limiting ready** - Infrastructure for future rate limiting
- **Error message sanitization** - No sensitive data in error responses

## 📊 Monitoring & Logging

### Log Levels
- **✅ Success** - Successful operations
- **❌ Errors** - Error conditions with stack traces
- **ℹ️ Info** - General information and cache operations

### Metrics
- Redis operation success/failure rates
- Cache hit/miss ratios
- Response times
- Error rates by type

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Docker (Future)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Considerations
- Set `NODE_ENV=production`
- Configure Redis for production (clustering, persistence)
- Set appropriate cache TTLs for your use case
- Monitor memory usage and Redis performance

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch
3. **Follow** the ESLint rules
4. **Write** tests for new features
5. **Ensure** all tests pass
6. **Submit** a pull request

### Development Guidelines
- Use TypeScript for all new code
- Follow the existing code style
- Add tests for new functionality
- Update documentation for API changes


## 🔮 Roadmap

- [ ] **Database Integration** - PostgreSQL/MongoDB for persistence
- [ ] **User Authentication** - JWT-based user management
- [ ] **Analytics** - Click tracking and statistics
- [ ] **Rate Limiting** - API usage limits
- [ ] **Custom Domains** - User-defined short domains
- [ ] **Bulk Operations** - Multiple URL shortening
- [ ] **API Keys** - Developer access management

---

**Built with ❤️ using Node.js, TypeScript, Express, and Redis** 