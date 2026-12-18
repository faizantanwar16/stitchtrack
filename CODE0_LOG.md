# Code0 usage log

## Task 1: User and Order models
- Mode and agent: Auto, Code-Zero
- Prompt: Asked it to write the User and Order models with the field rules
- What Code0 produced: Both models with validation, timestamps, a balance virtual and comments
- What I checked or changed: Wrote a script testing a valid order, a short phone number, advance above total, an invalid status, a missing owner, the default status and the balance in JSON. (Add anything you fixed here.) Code0 also made workType required, which I hadn't specified, and I kept that because every order needs one.
- Outcome: All checks pass; models committed