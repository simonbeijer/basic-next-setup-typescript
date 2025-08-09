# Template Setup Guide
## Transform This Template Into Your Branded Project

---

## 🎯 **Template Overview**

### What This Template Provides
This is a **production-ready Next.js 15 full-stack template** designed to give you a complete foundation for modern web applications. It's not just a basic starter - it's a comprehensive boilerplate with enterprise-level features already implemented.

### Technology Stack
- **Next.js 15.3.3** - Latest React framework with App Router
- **React 19.1.0** - Latest React with server components
- **PostgreSQL + Prisma 6.9.0** - Production database with type-safe ORM
- **JWT Authentication** - Complete login/logout system with secure token handling
- **Tailwind CSS 4.1.10** - Latest utility-first CSS framework
- **Docker** - Containerized development environment
- **Testing Suite** - Jest (unit) + Cypress (e2e) ready-to-use

### Security Features (Already Implemented)
- ✅ **Input validation and sanitization** on all endpoints
- ✅ **Rate limiting** on authentication endpoints  
- ✅ **Comprehensive security headers** (CSP, HSTS, XSS protection)
- ✅ **Secure JWT handling** with HttpOnly cookies
- ✅ **Password hashing** with bcrypt
- ✅ **Security event logging** for monitoring
- ✅ **Route protection** with middleware

### What's Ready to Use vs Template Placeholders
**✅ Fully Functional:**
- Complete authentication system (login/logout)
- Protected dashboard with user context
- Database models and API endpoints
- Security middleware and validation
- UI component library
- Docker development environment
- Testing infrastructure

**⚠️ Template Placeholders (Need Customization):**
- Generic project names throughout codebase
- Generic branding and metadata
- Default database credentials in docker-compose
- Placeholder content in dashboard
- `❗ CHANGE THIS` comments throughout codebase

---

## 🔧 **USER RESPONSIBILITIES**
### Here Are The Things You Need To Setup

**⚠️ CRITICAL: The following tasks MUST be done by YOU, not by any code assistant:**

### 🐳 **Docker Database Setup**
Your database is the foundation of your application - it's where all your user data, authentication info, and application state lives. Think of it as your app's memory that persists even when the server restarts.

```bash
docker compose up -d postgres
```

This command starts PostgreSQL in a Docker container, running in the background (`-d` flag). It's isolated from your system and easy to manage.

---

### 📝 **Environment Variables**
Environment variables are like your app's private configuration - they contain sensitive information that shouldn't be in your code. This keeps your secrets safe and lets you have different settings for development vs production.

**Create a `.env` file in your project root:**
```bash
DATABASE_URL="postgresql://simon:S1m0n@postgres:5432/yourprojectdb"
JWT_SECRET="your-secure-random-jwt-secret-32-characters-or-more"
```

The `DATABASE_URL` tells your app how to connect to the database. The `JWT_SECRET` is used to encrypt user authentication tokens - make it long and random for security.

---

### 🗄️ **Database Setup & Migrations**
Your database needs to know what tables and structure to create. Prisma handles this through migrations - think of them as blueprints that build your database schema.

```bash
npm run prisma:generate
npx prisma migrate dev --name init
npm run seed  # (optional - adds sample data)
```

These commands generate your database client, create the actual database tables, and optionally add some test data to work with.

---

### 📦 **Dependency Installation**
Your project needs all its packages and libraries installed. This is like gathering all the tools you need before starting to build.

```bash
npm install
```

This downloads all the packages listed in `package.json` - your React components, database tools, security libraries, and everything else the template uses.

---

### 🚀 **Development Commands**
Once everything is set up, you'll use these commands for testing and quality checks during development.

```bash
npm test           # Run your test suite
npm run lint       # Check code quality and style
```

The docker-compose setup handles running your development server automatically, so you don't need to run `npm run dev` manually.

---

## 🎨 **Template-to-Project Customization**
### Transform Generic Template Into Your Branded Project

### Step 1: Project Identity Changes
**Files to Update for Branding:**

1. **📦 package.json**
   ```json
   {
     "name": "your-project-name"  // Change from "basic-next-setup"
   }
   ```

2. **📖 README.md** 
   - Replace title with your project name
   - Update description with your project details
   - Remove template-specific content

3. **🌐 src/app/layout.js**
   ```javascript
   export const metadata = {
     title: "Your Project Name",        // Change from "Template"
     description: "Your project description"  // Update description
   };
   ```

4. **🐳 docker-compose.yml**
   ```yaml
   services:
     nextjs:
       container_name: your-project-app    # Change from "basic-next-setup"
       environment:
         - DATABASE_URL=postgresql://simon:S1m0n@postgres:5432/yourprojectdb
     postgres:
       container_name: your-project-postgres  # Change from "my_postgres"
       environment:
         POSTGRES_DB: yourprojectdb           # Change from "basicnextsetupdb"
   ```

### Step 2: Clean Up Template Markers
- **Remove all `❗ CHANGE THIS` comments** throughout the codebase
- These comments mark every place that needs customization

### Step 3: Customize Placeholder Data
**Files to Review:**

1. **Dashboard Content**
   - Check `src/app/(auth)/dashboard/page.js` for template-specific content
   - Update any placeholder text or data

2. **localStorage Keys**
   - Update localStorage keys to be project-specific
   - Found in components like `termsModal.js` and dashboard

3. **Component Branding**
   - Review UI components for any "Template" references
   - Update footer, header, or navigation elements

---

## 🚀 **Complete Setup Workflow**
### Step-by-Step Process to Get Running

### Phase 1: Environment Preparation (USER)
1. **Prerequisites Check**
   - Node.js v18+ installed
   - Docker and Docker Compose installed
   - npm or yarn available

2. **Clone and Install**
   ```bash
   # YOUR responsibility to run:
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Create .env file with:
   DATABASE_URL="postgresql://simon:S1m0n@postgres:5432/yourprojectdb"
   JWT_SECRET="your-secure-random-jwt-secret-32-characters-or-more"
   ```

4. **Database Setup**
   ```bash
   # YOUR responsibility to run these commands:
   docker compose up -d postgres
   npm run prisma:generate  
   npx prisma migrate dev --name init
   npm run seed  # (optional - adds sample data)
   ```

### Phase 2: Code Customization (Can be assisted)
5. **Project Branding** (follow Step 1 above)
6. **Template Cleanup** (follow Steps 2-3 above)

### Phase 3: Launch (USER)
7. **Start Development**
   ```bash
   # YOUR responsibility:
   docker compose up nextjs
   ```
   Visit `http://localhost:3000`

8. **Verify Setup**
   - [ ] Login page loads correctly
   - [ ] Can create test user and login
   - [ ] Dashboard shows user information
   - [ ] All branding shows your project name

---

## 🚨 **Troubleshooting Common Issues**

### Database Connection Issues
- **Problem**: `ECONNREFUSED` errors
- **Solution**: Ensure PostgreSQL container is running with `docker compose up -d postgres`

### Environment Variable Errors  
- **Problem**: JWT or database errors
- **Solution**: Verify `.env` file exists with correct `DATABASE_URL` and `JWT_SECRET`

### Port Conflicts
- **Problem**: Port 3000 or 5432 already in use
- **Solution**: Update ports in `docker-compose.yml` or stop conflicting services

### Prisma Issues
- **Problem**: Database schema out of sync
- **Solution**: Run `npx prisma migrate reset` and `npx prisma migrate dev`

### Build Errors
- **Problem**: TypeScript or linting errors
- **Solution**: Run `npm run lint` to identify issues

---

## 📝 **Development Workflow Commands**
### Commands YOU Will Use Regularly

```bash
# Development (Docker handles these)
docker compose up nextjs     # Start development server
docker compose up           # Start all services

# Database  
npm run prisma:generate    # Update Prisma client
npx prisma migrate dev     # Apply database migrations
npx prisma studio         # View database in browser
npm run seed              # Add sample data

# Testing
npm test             # Run unit tests
npm run test:e2e     # Run Cypress end-to-end tests

# Code Quality
npm run lint         # Check code quality
npm run prettier:format   # Format code style
```

---

## ⚡ **What Makes This Template Special**

### Production-Ready Features
- **Security-first architecture** with rate limiting, input validation, and secure headers
- **Modern Next.js 15** with App Router and server components
- **Type-safe database** operations with Prisma
- **Comprehensive testing** setup ready to use
- **Docker development** environment for consistency
- **Vercel deployment** configuration included

### Time-Saving Benefits  
- **Skip 2-3 weeks** of boilerplate setup
- **Enterprise-level security** already implemented
- **Best practices** baked into the architecture
- **Modern tooling** configured and ready
- **Testing infrastructure** established

### Perfect Starting Point For:
- SaaS applications
- Dashboard applications  
- E-commerce platforms
- Content management systems
- AI-powered applications
- Any app requiring user authentication

---

## 🎯 **Next Steps After Setup**

Once you've completed the setup and customization:

1. **Add Your Features**
   - Build on the existing authentication system
   - Add your business logic to the dashboard
   - Create new protected routes as needed

2. **Customize Styling**  
   - Modify the Tailwind CSS theme in `globals.css`
   - Update component styles to match your brand

3. **Deploy to Production**
   - Template is Vercel-ready
   - Update environment variables for production
   - Configure your production database

4. **Scale and Extend**
   - Add more API endpoints following existing patterns
   - Implement user roles and permissions
   - Add email notifications or other integrations

---

**This template gives you a production-ready foundation. Focus on building your unique features instead of basic infrastructure!**