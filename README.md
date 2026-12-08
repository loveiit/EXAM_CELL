# EXAM CELL — School of Artificial Intelligence

Department examination portal built with Next.js and Supabase.

## Features
- Email/password authentication; public self-registration creates student accounts.
- Department administrator provisions faculty/admin accounts and assigns student identifiers.
- Faculty create courses, examinations, instructions, duration and schedule.
- MCQ, multiple-select, true/false, short-answer and long-answer questions.
- Assign examinations to all active students in the department.
- Student exam interface with autosaved answers, timed attempt workflow and submission.
- Optional mandatory webcam permission with periodic JPEG evidence snapshots in the private `proctor-evidence` bucket.
- Browser visibility/fullscreen events and attempt heartbeat are logged.

## Environment
Set these Vercel variables for Production, Preview and Development:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Never put a Supabase service-role or secret key in a `NEXT_PUBLIC_*` variable or browser code.

## Run locally
```bash
npm install
npm run dev
```

## Important operational notes
1. The app expects the existing Supabase project schema and private `proctor-evidence` bucket.
2. New registrations are students. A department admin must provision faculty/admin roles and department assignments in Supabase.
3. Ensure exam assignments are restricted by the database RLS policies.
4. Webcam evidence is sensitive student data. Provide clear notice, limit access, and establish retention/deletion rules before production use.
5. This is browser-based monitoring, not AI identity verification. It cannot guarantee that a student is not using another device or receiving outside help.
6. Test authentication, RLS, exam assignment, camera upload, student isolation, autosave and submissions using separate admin, faculty and student accounts before a live examination.


Initial Git-connected deployment configured. Changes pushed to `main` trigger Vercel builds.
