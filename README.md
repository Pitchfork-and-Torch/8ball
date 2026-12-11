# 8ball

A magic eight ball in the browser. Shake it for a classic yes or no, a permission slip, a small dare, an odd idea, or a short affirmation. Answers stay on this device.

Play it at [8ball.grok.me](https://8ball.grok.me).

## Install

You need Node.js 20.19 or newer, or Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://127.0.0.1:8080

## Use it

1. Pick a mode.
2. In Classic, type a yes or no question if you want one.
3. Press and release the ball. With a keyboard, focus the ball and press Enter or Space.
4. Copy the result, or open History to revisit an answer or reset.

## Scripts

- `npm run dev` starts the local site on port 8080.
- `npm run build` builds the production site. Database migrations run only when `DATABASE_URL` is set.
- `npm run typecheck` runs the TypeScript checker.
- `npm run lint` runs the linter.

## Sign-in callbacks

After the identity provider approves a login, it sends the browser back to this app:

- `/api/auth/oauth2/callback/grok-google`
- `/api/auth/oauth2/callback/grok-x`

Register those paths on each origin (production and any preview host). Better Auth 1.7 listens on `/api/auth/callback/<providerId>` and this app rewrites the older path onto that route, so the registered URLs stay the same.

## License

MIT. Copyright (c) 2026 Pitchfork-and-Torch.

Bug reports: [GitHub Issues](https://github.com/Pitchfork-and-Torch/8ball/issues).
