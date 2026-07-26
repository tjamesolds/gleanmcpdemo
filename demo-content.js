/* ============================================================================
   DEMO CONTENT — Lattice Evidence Based Updates prototype
   ============================================================================

   Everything the agent "drafts" when you click "Draft from my work" lives in
   this file. Edit it, save, refresh the browser. There is no build step.

   KEEP THIS FILE IN THE SAME FOLDER as index.html. If they get separated the
   prototype will tell you so rather than failing silently.

   ---------------------------------------------------------------------------
   HOW TO WRITE BULLETS

   Plain text only — no HTML, no escaping. Just type.

     A simple bullet ..... "Focused on people and org execution this week."

     With sub-bullets .... { text: "Current Jira work in progress included:",
                             sub: [ "EPD-141 — MCP EU Data Residency GA",
                                    "EPD-133 — MCP: write updates and goals" ] }

   Ticket references are detected automatically. Anything shaped like
   EPD-141 / ABC-99 becomes a styled evidence link — you don't need to mark
   it up. This is the visual payoff of the whole demo, so mention tickets
   freely.

   Punctuation, arrows (→), em dashes (—) and accents are all fine.

   ---------------------------------------------------------------------------
   PROVENANCE OF THE CURRENT TEXT

   Questions 1–3 and their bullets are transcribed VERBATIM from the real
   production Updates screenshots, except that all colleague names have been
   replaced with fictional ones. Nothing here was read from a live API.

   Colleague names in use across both persona files (kept consistent, so the
   same person is the same person in either): Priya, Mateo, Amara, Wei.
   ============================================================================ */

window.DEMO_CONTENT = {

  /* The week being reported on. Drives the highlighted row in the left rail,
     the scan line, the drafting screen, the submitted banner and footer.
     Must match one of the labels in the rail to highlight correctly. */
  week: 'Jul 27 – Jul 31',

  /* Total sources the agent claims to have used. Drives the
     "Powered by N sources" link and the drafting-screen caption. */
  poweredBy: 26,

  /* Shown on the "tools connected" screen, before drafting starts. */
  scanSummary: 'Lattice Agent found 14 Jira issues, 9 pull requests, 3 Notion docs, and 6 Glean results from Jul 27 – Jul 31.',

  /* ------------------------------------------------------------------------
     LEFT RAIL — the week list.

     `mood` sets the emoji shown on the right of each row. Valid values:
        'awful'  😞    'poor' 😟    'neutral' 😐    'good' 🙂    'great' 😄
     Omit mood (or use null) for "--", which is what an unrated week shows.

     The row matching `week` above is the highlighted one.

     Current split across the 11 past weeks: 8 good (73%), 2 great, 1 poor.
     ------------------------------------------------------------------------ */
  weeks: {
    current: [
      { label: 'Jul 27 – Jul 31' }              // in progress, not yet rated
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

  /* ------------------------------------------------------------------------
     TOOL CONNECTIONS — the rows in the "Connect your tools" modal.

       logo ....... 'github' | 'jira' | 'notion' | 'glean'
       status ..... 'connected'  -> green "Connected" + Disconnect link
                    'available'  -> muted "Not connected" + Connect button
       account .... optional. When present on a connected row, shows the
                    signed-in identity instead of the plain "Connected" label.

     Rows with status 'available' are what advance the demo — their Connect
     button moves to the "tools connected" screen.

     All four start unconnected so the story reads cleanly: nothing connected
     -> connect your tools -> the agent drafts from your work.
     ------------------------------------------------------------------------ */
  connectors: [
    { name: 'GitHub', logo: 'github', status: 'available' },
    { name: 'Jira',   logo: 'jira',   status: 'available' },
    { name: 'Notion', logo: 'notion', status: 'available' },
    { name: 'Glean',  logo: 'glean',  status: 'available' }

    /* To show a row as already connected, set status to 'connected'. Add an
       optional account to show the signed-in identity instead of a plain
       "Connected" label:

         { name: 'Jira', logo: 'jira', status: 'connected',
           account: { name: 'Jordan Reyes', email: 'jordan.reyes@example.com' } }
    */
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
    author:   { name: 'Sofia Haddad', title: 'Director of Product Engineering', pronouns: 'She/Her' },
    sharedAt: 'August 1, 2026 @ 9:14 AM',
    /* Sentiment the submitted update carried. Only used when the author
       journey has not been played live — picking a face on the draft
       screen overrides it. */
    mood:     'great',
    teammates: [
      { name: 'Priya Raman',   pronouns: 'She/Her', title: 'Senior Product Manager' },
      { name: 'Mateo Alvarez', pronouns: 'He/Him', title: 'Engineering Manager' },
      { name: 'Amara Okafor',  pronouns: 'She/Her', title: 'Product Manager' },
      { name: 'Wei Zhang',     pronouns: 'They/Them', title: 'Staff Software Engineer' }
    ]
  },

  /* ------------------------------------------------------------------------
     QUESTION HEADINGS
     ------------------------------------------------------------------------ */
  questions: {
    focus:    'What did you focus on this week?',
    plans:    'What are your plans and priorities for next week?',
    blockers: 'What challenges or roadblocks do you need help with?',
    extra:    'Is there anything else on your mind you’d like to share?'
  },

  /* Placeholder text for the empty, human-only fourth question. */
  extraPlaceholder: 'Write a draft of your update…',

  /* ------------------------------------------------------------------------
     THE DRAFT — what appears after "Draft from my work"
     This is the main thing you'll want to tune.
     ------------------------------------------------------------------------ */
  draft: {

    focus: [
      'Focused on people and org execution across the team this week, including several 1:1s to unblock work, tighten scope, and align on near-term priorities.',
      'Worked with Priya on H2 planning for data delivery and reporting, including narrowing the near-term path toward a Google Sheets / Excel scheduling approach while continuing to validate broader warehouse demand.',
      'Spent time with Mateo on BET3 planning and delivery definition, aligning on milestone structure, sequencing, and the concrete work needed for permissions and admin experience efforts.',
      'Worked closely with Amara on tightening product thinking and user grounding for demo / integrations work, including pushing for more concrete evidence, clearer user-centric framing, and a stronger escalation package for Rippling issues.',
      'Coordinated with Wei on platform / AI platform planning, onsite programming, bet execution, and reducing ambiguity around ownership, scope, and dated milestones.',
      'Also spent time on difficult people-management work and coordination with People / leadership on a sensitive performance-related situation.',
      'Received encouraging public feedback from Sales that support on a fast-moving MCP deal helped move prospects into legal review faster than expected.',
      { text: 'Current Jira work in progress included:',
        sub: [
          'EPD-141 — MCP EU Data Residency GA',
          'EPD-133 — MCP: write updates and goals',
          'EPD-85 — Lattice → Rippling Review Push (EAP)'
        ] }
    ],

    plans: [
      'Continue driving bet and strategy work with a stronger metrics / milestone framework and clearer decision owners.',
      'Follow through on platform and AI platform planning items from my sync with Wei, including reducing ambiguity on Lakehouse / data sync direction and related ownership questions.',
      { text: 'Keep supporting Priya, Mateo, and Amara on their active priorities:',
        sub: [
          'Priya: validate near-term reporting / delivery direction and leadership alignment.',
          'Mateo: lock milestone sequencing and ensure key dependencies / dates are socialized.',
          'Amara: help tighten scope, expectations, and stakeholder communication on demos / integrations work.'
        ] },
      { text: 'Continue work tied to active platform / integrations execution, including MCP and review sync initiatives such as:',
        sub: [
          'EPD-141 — MCP EU Data Residency GA',
          'EPD-112 — Lattice → Rippling Review Push (GA)',
          'EPD-123 — Lattice → ADP Review Sync (GA)'
        ] },
      'Continue leadership and communication work tied to org changes, staffing, and team execution.'
    ],

    blockers: [
      'The main challenge right now is organizational and ownership ambiguity across Platform, HRIS/integrations, and related roadmap areas. A lot of my time is going toward reducing confusion, clarifying decision-making, and helping the team operate through change.',
      'There is also some execution risk from transitions and knowledge transfer, especially where scope is moving but expertise is still concentrated in a few people.',
      'I may need help from leadership in keeping ownership boundaries and prioritization crisp so teams are not working through competing signals.'
    ]
  }
};
