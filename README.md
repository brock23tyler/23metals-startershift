# StarterShift | 23METALS

[Live prototype](https://startershift-23-study.brock23tyler.chatgpt.site/) · [42-second illustrated walkthrough](https://www.youtube.com/watch?v=FKZNvpsEOaY)

Created during December 2026 hackathon window with ChatGPT assistance.
A working student chooses a time budget and energy level, enters tasks and receives an explainable recommendation. No LLM or paid API: a transparent local Bayesian Bernoulli feedback estimator (Beta(2,2) prior) learns category and energy/time-context success. Exact context observations weigh 1, related context observations .35. Score = .65 estimated fit + urgency + effort fit + bounded duration fit. Hard time filter excludes infeasible tasks. Feedback is capped at 300 observations. This is an adaptive recommender, not a prediction of academic success. HTML/CSS/JavaScript, Web Storage; no tracking, external calls, private examples or backend. Open index.html via a static HTTP server. The sample tasks are fictional and never loaded without a click.
Files: index.html, engine.js, app.js, README.txt. Code contains no proprietary 23METALS projects or records. Tests cover empty queue, duration, learning direction, urgency, completed tasks and context weighting.

## Run locally

Serve this folder using any static web server, then open index.html. There are no dependencies, backend, or API keys.

## Demo

Load the fictional example tasks, select a 25-minute window and medium energy, and rate the suggested assignment as a good fit. The observed estimate moves from 50% to 60%. Completion selects the next feasible task.

## Rights

The code is provided for review of the competition entry; no additional license is granted. No personal data or other 23METALS projects are included.
