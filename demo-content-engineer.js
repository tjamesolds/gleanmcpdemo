/* ============================================================================
   DEMO CONTENT — ENGINEER persona, with deliberate signal/noise mix
   ============================================================================

   A drop-in alternative to demo-content.js. Same shape, different voice:
   an IC backend engineer on the MCP / integrations team rather than a
   manager-of-managers.

   TO ACTIVATE — pick either:
     a) In index.html, find the script tag near the bottom of the body marked
        "ACTIVE PERSONA" and point its src at demo-content-engineer.js instead
        of demo-content.js.
     b) Or rename the files (keep a copy of the original first).

   (Deliberately no literal script tags written out above: an HTML parser ends
   a script element at the first closing tag it sees, even inside a JS comment,
   so spelling one out here would truncate this file if it were ever inlined
   into the page rather than loaded by src.)

   ---------------------------------------------------------------------------
   WHAT THIS VARIANT IS FOR

   The point is to show what naive evidence aggregation actually produces.
   The split, counting top-level bullets:

     focus      5 real / 5 noise
     plans      3 real / 3 noise
     blockers   2 real / 3 noise

   Noise slightly outweighs signal, and it weighs even heavier than the counts
   suggest because one noise bullet expands into three sub-bullets. That is
   deliberate: a high-volume week is exactly when aggregation degrades, and
   the padding is the point.

   The kinds of noise represented:

     - a duplicate ticket counted a second time as separate work
     - a spike closed during backlog grooming, with no code written
     - a typo fix in a document from a year ago, reported as an update
     - Dependabot merges and a formatting sweep, attributed as contribution
     - status churn (reopen/close) read as progress
     - a single drive-by comment on another team's ticket
     - "plans" and "blockers" auto-derived from all of the above

   Every bullet below is tagged SIGNAL or NOISE so you can talk to it live,
   or delete the noise to show the cleaned-up version. The tags are comments
   and never render.

   The noise is interleaved rather than grouped at the bottom, so a viewer has
   to actually read to spot it — which is the uncomfortable part.
   ============================================================================ */

window.DEMO_CONTENT = {

  week: 'Jul 27 – Jul 31',

  /* Deliberately high — volume is what creates the noise problem. */
  poweredBy: 71,

  scanSummary: 'Lattice Agent found 38 Jira issues, 26 pull requests, 12 Notion docs, and 9 Glean results from Jul 27 – Jul 31.',

  /* Rail is identical to the default persona so this stays a true drop-in. */
  weeks: {
    current: [
      { label: 'Jul 27 – Jul 31' }
    ],
    past: [
      { label: 'Jul 20 – Jul 24', mood: 'good'  },
      { label: 'Jul 13 – Jul 17', mood: 'great' },
      { label: 'Jul 6 – Jul 10',  mood: 'good'  },
      { label: 'Jun 29 – Jul 3',  mood: 'good'  },
      { label: 'Jun 22 – Jun 26', mood: 'poor'  },
      { label: 'Jun 15 – Jun 19', mood: 'good'  },
      { label: 'Jun 8 – Jun 12',  mood: 'good'  },
      { label: 'Jun 1 – Jun 5',   mood: 'great' },
      { label: 'May 25 – May 29', mood: 'good'  },
      { label: 'May 18 – May 22', mood: 'good'  },
      { label: 'May 11 – May 15', mood: 'good'  }
    ]
  },

  connectors: [
    { name: 'GitHub', logo: 'github', status: 'available' },
    { name: 'Jira',   logo: 'jira',   status: 'available' },
    { name: 'Notion', logo: 'notion', status: 'available' },
    { name: 'Glean',  logo: 'glean',  status: 'available' }
  ],

  /* ------------------------------------------------------------------------
     MANAGER REVIEW — the Team updates list and the review modal.

       author ..... whose update is being reviewed. This is the person who
                    composed the update on screens 1-6, so the name must NOT
                    be one of the colleagues mentioned in the draft text.
       sharedAt ... timestamp in the review modal footer.
       teammates .. populates the Team updates table. Surnames are used here
                    while the draft text uses first names only, deliberately:
                    that is how the real product reads.
     ------------------------------------------------------------------------ */
  review: {
    author:   { name: 'Sofia Haddad', title: 'Senior Software Engineer', pronouns: 'She/Her' },
    sharedAt: 'August 1, 2026 @ 9:14 AM',
    /* Sentiment the submitted update carried. Only used when the author
       journey has not been played live — picking a face on the draft
       screen overrides it. */
    mood:     'good',
    teammates: [
      { name: 'Priya Raman',   pronouns: 'She/Her', title: 'Senior Product Manager' },
      { name: 'Mateo Alvarez', pronouns: 'He/Him', title: 'Engineering Manager' },
      { name: 'Amara Okafor',  pronouns: 'She/Her', title: 'Product Manager' },
      { name: 'Wei Zhang',     pronouns: 'They/Them', title: 'Staff Software Engineer' }
    ]
  },

  questions: {
    focus:    'What did you focus on this week?',
    plans:    'What are your plans and priorities for next week?',
    blockers: 'What challenges or roadblocks do you need help with?',
    extra:    'Is there anything else on your mind you’d like to share?'
  },

  extraPlaceholder: 'Write a draft of your update…',

  draft: {

    /* ---------------------------------------------------------------------
       FOCUS — 5 real items, 5 noise items, interleaved
       --------------------------------------------------------------------- */
    focus: [

      // SIGNAL — the week's actual headline work
      'Shipped write-path scope validation for MCP updates behind a feature flag, including permission checks for both goal and update mutations. EPD-133 is in review.',

      // SIGNAL — specific, has a measured outcome
      'Tracked down a race condition in the review sync worker that double-posted reviews when a retry landed inside the dedupe window. Fix is deployed and the duplicate rate has held at zero across three days of monitoring.',

      // NOISE — duplicate ticket. Same work as EPD-133 above, filed twice,
      // both moved to Done, so the aggregator counted it as separate output.
      'Completed EPD-140 — MCP: write updates and goals.',

      // SIGNAL — code review with a real finding
      'Reviewed the EU data residency migration PRs on EPD-141 and flagged two places where the region key was read from the request instead of the tenant record.',

      // NOISE — a spike from 14 months ago, closed during backlog grooming.
      // No code was written. Reads like delivery; was housekeeping.
      'Closed EPD-12 — Spike: evaluate GraphQL federation for the public API.',

      // SIGNAL — collaboration with a concrete diagnosis
      'Paired with Amara for an afternoon on the Rippling escalation, reproduced the failing sync locally, and narrowed it to their pagination cursor resetting between pages.',

      // NOISE — a one-character typo fix in a document from last year
      'Updated “Q3 2024 On-Call Rotation” in Notion.',

      // SIGNAL — unglamorous but real, with a number attached
      'Cut flaky tests in the integrations suite from 14 to 3 by isolating shared fixture state between runs.',

      // NOISE — bot merges and a Prettier sweep, reported as contribution
      { text: 'Other engineering activity this week:',
        sub: [
          'Merged 6 pull requests in api-gateway, including 4 Dependabot version bumps and a lockfile refresh.',
          'Contributed to 47 files across the monorepo.',
          'Reopened and closed EPD-88 — Add index to review_cycles.'
        ] },

      // NOISE — a single drive-by comment on another team's ticket
      'Contributed to DATA-2291 in the Data Platform project.'
    ],

    /* ---------------------------------------------------------------------
       PLANS — 3 real, 3 derived from noise. This is where auto-drafting
       gets actively misleading: it proposes continuing work that does not
       exist.
       --------------------------------------------------------------------- */
    plans: [

      // SIGNAL — real next step with the real open question
      'Get EPD-133 through review and out from behind the flag. The open question is whether goal mutations need their own scope or can share the update scope.',

      // SIGNAL
      'Finish the region-key fixes on EPD-141 so the residency path stops reading tenant config from the request.',

      // NOISE — nothing to continue; the spike was closed as stale
      'Continue work on EPD-12 — Spike: evaluate GraphQL federation for the public API.',

      // SIGNAL
      'Write up the Rippling pagination finding so Amara has something concrete to send their team.',

      // NOISE — next steps on a ticket that is a duplicate of EPD-133
      { text: 'Follow-ups carried over from this week:',
        sub: [
          'Next steps on EPD-140 — MCP: write updates and goals.',
          'Follow up on “Q3 2024 On-Call Rotation”.',
          'Revisit the 2023 Incident Postmortem Template, updated this week.'
        ] },

      // NOISE — a plan invented from a dependency bump
      'Monitor the api-gateway dependency upgrades merged this week.'
    ],

    /* ---------------------------------------------------------------------
       BLOCKERS — 2 real and genuinely useful, 3 that waste a manager's
       attention. The contrast here is the sharpest in the whole demo.
       --------------------------------------------------------------------- */
    blockers: [

      // SIGNAL — a real decision request with a named consequence
      'Need a decision on whether write scopes are per-resource or a single mcp:write scope. This is what is keeping EPD-133 behind the flag.',

      // SIGNAL — a real environmental blocker
      'The integrations staging environment has been rate-limited by Rippling since Tuesday, which makes the escalation hard to verify end to end.',

      // NOISE — blocked on a duplicate of the ticket above
      'Blocked on EPD-140 — MCP: write updates and goals.',

      // NOISE — extracted from a comment thread the engineer touched once
      'Waiting on input from the comment thread on DATA-2291.',

      // NOISE — an unreviewed bot PR surfaced as a human blocker
      'Awaiting review on an open Dependabot pull request in api-gateway.'
    ]
  }
};
