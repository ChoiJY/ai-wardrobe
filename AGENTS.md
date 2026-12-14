# AI Wardrobe repository guide

## Scope
- This is a mobile-first monorepo. The Expo app lives in `apps/mobile`.
- The first milestone is a local-first UX prototype. Do not add a backend or call external AI APIs.
- Keep product catalog records separate from the user's owned garment and wear feedback.
- Never invent garment measurements, product facts, or recommendation accuracy. Mark unknown fields as unverified.

## Development
- Use TypeScript and Expo Router conventions.
- Keep data access behind a small repository module so it can later be replaced by a Spring Boot API.
- Persist user edits locally and keep sample catalog data as clearly labeled seed data.
- Use Korean UI copy, neutral colors, accessible touch targets, and avoid decorative card borders/gradients.
- Before completing a feature, run the available type check and tests when requested.
