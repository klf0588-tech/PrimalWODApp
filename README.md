# PRIMAL launch starter

A first-launch web console for PRIMAL, connected to the existing Supabase project.

## Included
- Email/password authentication
- Organization membership lookup and gym switching
- Owner/admin/coach-facing overview
- Member roster and add-member form
- Class session scheduling
- Workout draft creation and publish action
- Responsive dark industrial PRIMAL styling

## Not included yet
This is a launch starter, not the complete product. It does not yet include member self-service booking, invitations/onboarding, billing checkout, messaging UI, migration UI, competition UI, push notifications, or mobile app-store builds. The backend has more modules than this first web interface exposes.

## Setup
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Add the Supabase URL and the project's **publishable key** from Supabase Settings → API Keys. Never use a service-role key in the browser.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open http://localhost:3000.

## Production deployment
Deploy this folder as a Next.js app to Vercel or another Next.js host. Configure the same two public environment variables in the hosting dashboard. Add the production URL to Supabase Authentication → URL Configuration → Site URL and Redirect URLs. Enable email confirmation and configure a real SMTP provider before inviting real members.

## Critical launch checks
- Test signup, email confirmation, login, logout, and password reset.
- Confirm organization creation/onboarding is wired to the deployed app. Existing accounts without an active organization will see the no-workspace message.
- Test each CRUD operation with separate owner, coach, and athlete accounts.
- Verify RLS denies cross-gym reads and unauthorized writes.
- Configure backups, monitoring, support contact, and privacy/terms pages before paid public launch.
