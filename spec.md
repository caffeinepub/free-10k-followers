# Specification

## Summary
**Goal:** Add a "5K Fast Track" quick-growth mode alongside the existing 15K follower flow, giving users an accelerated path to 5,000 Instagram followers with higher-reward tasks.

**Planned changes:**
- Add a `getFastTrackTasks` backend query returning at least 4 accelerated tasks with follower rewards of 200–500 each (totaling ≥5,000 combined), supporting task completion that credits followers without affecting existing standard task logic
- Create a dedicated "5K Fast Track" screen displaying fast-track task cards (title, description, reward, Claim button), with completed tasks shown as disabled, and a progress bar toward the 5,000 follower milestone with a percentage label; uses the existing electric teal/coral-pink gradient dark theme with Instagram-specific language
- Add a "5K Fast Track" navigation link in the app header alongside Profile, Tasks, and Leaderboard
- Add a tagline or badge (e.g., "Now with 5K Fast Track!") in the app header or registration screen to surface the new feature to new users

**User-visible outcome:** Users can navigate to a new "5K Fast Track" screen, complete high-reward tasks to reach 5,000 Instagram followers faster, and track their progress via a dedicated progress bar, while the app header and registration screen highlight this new fast-growth path.
