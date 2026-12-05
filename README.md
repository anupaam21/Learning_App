# LearnHub: W3Schools-style MERN learning app

## Run it
Needs Node 18+ and MongoDB running locally (or an Atlas URI).

```bash
# 1. API
cd server
cp .env.example .env        # set JWT_SECRET (and MONGO_URI if not local)
npm install
npm run seed                # loads 9 lessons + quizzes
npm run dev                 # http://localhost:5000

# 2. Client (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

## Structure
- `server/models`: User (progress + badges), Lesson (structured content blocks + example code), Quiz
- `server/routes`: auth, lessons (list/search/get), quiz (fetch + submit/grade), progress
- `client/src/pages`: Home, Lesson, Editor (`/editor/:lessonId`), Profile, Login/Register
- `client/src/components`: Navbar (tabs, instant search, theme), Sidebar, CodeBlock (Prism + copy), Quiz

## Adding lessons
Add an object to the `lessons` array in `server/seed.js` and run `npm run seed` again.
Re-seeding creates new lesson IDs, so already-saved user progress is reset.
