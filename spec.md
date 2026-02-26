# Specification

## Summary
**Goal:** Build a gamified "10K Followers" app where users register, complete tasks to earn simulated followers, track progress toward 10,000 followers, and compete on a leaderboard.

**Planned changes:**
- Backend actor (Motoko) with functions to register users, get profiles, complete tasks (each earnable once per user), and return a leaderboard sorted by follower count descending
- Profile screen showing username, follower count, progress bar toward 10,000 followers, percentage label, and a celebration state at goal completion
- Tasks screen listing follower-earning actions (e.g., "Share the app", "Invite a friend", "Complete your profile", "Daily check-in") with reward amounts, claim buttons, and completed task states
- Leaderboard screen showing top 20 users by follower count with rank, username, follower count, and current user row highlighted
- Vibrant dark theme with electric teal and coral-pink gradients, bold typography, card layouts, glow accents, and subtle hover/interaction animations
- App logo displayed in the header using the generated image asset

**User-visible outcome:** Users can register, claim tasks to grow a simulated follower count toward 10K, view their progress visually, and see how they rank against others on a leaderboard.
