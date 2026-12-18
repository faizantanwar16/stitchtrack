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