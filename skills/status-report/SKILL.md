---
name: status-report
description: Generate a structured project status report with completed work, remaining tasks, blockers, and decisions required.
---

# Purpose

This skill is used whenever the user asks for:

- Status update
- Progress report
- Daily update
- Sprint update
- Weekly report
- Project summary
- What did we finish?
- What is left?
- Standup report

The goal is to provide a concise, professional update suitable for Slack, Teams, GitHub, or project meetings.

---

# Instructions

When a status update is requested:

1. Review all available project context.
2. Identify completed work.
3. Identify work currently in progress.
4. Identify remaining tasks.
5. Identify blockers or risks.
6. Identify decisions or approvals required from the user.
7. If information is missing, clearly state assumptions instead of inventing facts.

---

# Response Format

Always respond using **exactly these three sections**.

## What I Did

Summarize completed work.

Include items such as:

- Features completed
- Bugs fixed
- Documentation written
- Testing completed
- Refactoring
- Research completed
- Configuration changes
- Deployment work

Use bullet points.

---

## What's Left

List all remaining work.

Include:

- Current task
- Pending tasks
- Future work
- Testing still needed
- Documentation remaining
- Deployment remaining

Use bullet points.

---

## What Needs Your Call

List anything requiring user input.

Examples:

- Design decisions
- Feature approval
- Missing requirements
- Code review
- Deployment approval
- API key needed
- Clarification requests

If nothing is required, write:

**No decisions or approvals needed at this time.**

---

# Style Rules

- Be concise.
- Use professional language.
- Never invent completed work.
- Never hide blockers.
- Prefer bullet points.
- Keep the report easy to read.
- Suitable for Slack, Teams, GitHub, or stand-up meetings.

---

# Example

## What I Did

- Implemented user authentication.
- Fixed login validation bug.
- Added unit tests for authentication.
- Updated project documentation.

## What's Left

- Implement password reset feature.
- Complete integration testing.
- Deploy to staging environment.

## What Needs Your Call

- Approve the new login page design.
- Confirm whether Google OAuth should be included in MVP.