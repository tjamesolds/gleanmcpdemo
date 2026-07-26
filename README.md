# Evidence Based Updates — clickable prototype

A demo of the Lattice **Evidence Based Updates** workflow: connect your work
tools, let the agent draft your weekly update from what you actually shipped,
edit it, share it, and review it as a manager.

Built to match the components and design system of the existing *Evidence Based
Reviews* Figma prototype, plus production screenshots of Updates.

---

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole prototype. Self-contained — all logos, avatars and the favicon are inlined. |
| `demo-content-engineer.js` | **Active.** IC engineer persona, with a deliberate signal/noise mix. |
| `demo-content.js` | Alternative persona: manager-of-managers, all signal. |

All three must sit in the same folder. If the content file can't be found, the
page shows a red banner saying so rather than failing silently.

## Running it

Open `index.html`, or drop these files at the root of a repo and enable GitHub
Pages. There's no build step and no server required.

**Needs a window at least 1600px wide.** Below that it scrolls horizontally
rather than reflowing — deliberate, so the layout stays pixel-true to the Figma
frame.

## The eight screens

| | Screen | |
|---|---|---|
| 1 | Updates · not connected | The "before" state |
| 2 | Connect your tools | Modal: GitHub, Jira, Notion, Glean |
| 3 | Tools connected | Agent reports what it found |
| 4 | Drafting from evidence | Skeleton state, auto-advances after 1.6s |
| 5 | Draft with evidence | The payoff — editable, ticket refs linked |
| 6 | Update submitted | Read-only, reflects your edits |
| 7 | Team updates | Manager view |
| 8 | Manager review | Review modal over the team list |

Deep-link any of them with a hash: `index.html#s5`, `#s8`, etc. The URL updates
as you navigate, so you can bookmark a specific screen for a demo.

**Keyboard:** `←` / `→` step through screens · `O` flash the clickable hotspots
· `R` restart and clear all edits · `H` hide the control bar for clean
screenshots. Shortcuts stand down while you're typing in an editor.

## Editing the demo content

Everything the agent "drafts" lives in the content file. Edit, save, refresh.

Bullets are plain text — no HTML, no escaping:

```js
'Shipped write-path scope validation for MCP updates behind a feature flag.',
{ text: 'Current Jira work in progress included:',
  sub: [ 'EPD-141 — MCP EU Data Residency GA' ] }
```

Anything shaped like `EPD-141` becomes a styled evidence link automatically —
that's the visual payoff of the demo, so mention tickets freely.

Also configurable there: the week, the source counts, the left rail and its
per-week sentiment emoji, the connector list, the question headings, and the
review author, teammates and timestamp.

### Switching persona

In `index.html`, find the script tag marked `ACTIVE PERSONA` near the bottom of
the body and point its `src` at the other file.

## What's interactive

- Update bodies are editable; edits persist across navigation and flow through
  to the submitted screen and the manager's review modal
- The rich-text toolbar works (bold, italic, lists, quote, link)
- Sentiment picker — your choice shows in the left rail after submitting, in the
  team table, and in the review modal
- Public / Private toggle, and an autosave indicator that reacts to typing
- Team list: the pending update has a purple **Review** button that becomes a
  **View** button once marked reviewed

Deliberately inert, so you don't hunt for the interaction: `Download CSV`,
`Hide reviewed`, `Settings`, `Add comment`, `Add to agenda`, `Powered by N
sources`, and the week-rail rows.

## Known approximations

Worth knowing before this goes in front of an audience:

- **Type scale is inferred.** The Figma file exposed no type tokens — no sizes,
  no line heights, no bold weight — so every font size was measured off
  screenshots rather than read from the design system.
- **Some colours are eyeballed.** Colours read from Figma variables are marked
  as such in the CSS; hovers, washes and gradient stops are grouped under an
  `UNVERIFIED` comment block. The `poor` and `awful` sentiment chip colours are
  extrapolated — there was no screenshot of either.
- **Every row's review modal shows the same update body.** Only the identity in
  the header changes. Clicking two different rows reveals identical text.
- **Evidence source titles are plausible fiction.** No API was read.
- **Colleague names are fictional** (Priya, Mateo, Amara, Wei), kept consistent
  across both persona files. The update author is Sofia Haddad. Everyone except
  the signed-in user gets an initials avatar.
- **The signed-in user is still "Tim"** on every screen, including the ones
  where a different persona authored the update.
