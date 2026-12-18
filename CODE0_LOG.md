# Code0 usage log

## Task 1: User and Order models
- Mode and agent: Auto, Code-Zero
- Prompt: Asked it to write the User and Order models with the field rules
- What Code0 produced: Both models with validation, timestamps, a balance virtual and comments
- What I checked or changed: Wrote a script testing a valid order, a short phone number, advance above total, an invalid status, a missing owner, the default status and the balance in JSON. (Add anything you fixed here.) Code0 also made workType required, which I hadn't specified, and I kept that because every order needs one.
- Outcome: All checks pass; models committed
## Task 2: Orders API
- Mode and agent: Planned, Code-Zero
- Prompt: Asked it to build the 6 order routes with ownership checks, field whitelisting, safe search, and one-step status changes
- What Code0 produced: (what it wrote, and the plan it showed)
- What I checked or changed: Reviewed the code for owner filtering, field whitelisting and save() in update; ran 15 Thunder Client tests. (Add anything you fixed, and any test that failed.)
- Outcome: (which tests passed)
## Task 3: Bug fixes (Code-Zero lead, Bug Hunter helper stopped early)
- Mode and agent: Planned, Bug Hunter (the helper was stopped; the lead agent applied the changes)
- Prompt: Described a Delivered-status bug and an advance-vs-total edit bug, asked for root cause first, then the smallest fix
- What Code0 produced: A correct guard for Delivered orders. It also "fixed" the advance bug with a pre('save') hook, even though I had found that the original validator already worked.
- What I checked or changed: Reproduced the Delivered bug first, re-ran the same request after. Found the new hook threw a plain Error (which my error handler returns as 500, not 400) and used next(), which newer Mongoose does not support. I replaced it with a pre('validate') hook using invalidate() and re-tested create, edit and status changes.
- Outcome: Delivered orders return 400 with a clear message; advance cannot exceed total on any save