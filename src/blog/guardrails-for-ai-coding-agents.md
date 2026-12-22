---
title: "Guardrails for AI Coding Agents: A Practical Checklist"
eyebrow: "AI Engineering"
dek: "Letting an AI agent write code is the easy part. Making sure it can't quietly break your build, your data, or your architecture takes deliberate guardrails — here's what that actually looks like in practice."
description: "A practical guardrail framework for AI coding agents — scope limits, required review, CI enforcement, and shared context — and what still needs a human regardless of how good the guardrails are."
date: 2026-08-16
readTime: "9 min read"
image: "/assets/img/og/guardrails-for-ai-coding-agents.png"
faq:
  - q: "What are guardrails for an AI coding agent?"
    a: "Guardrails are controls that catch a mistake regardless of what the agent reports about its own work: scope limits on what it can touch, a required human review before anything merges, automated checks (tests, linting, security scans) that run in CI, and shared context files that reduce how often it needs correcting in the first place."
  - q: "Do guardrails replace code review?"
    a: "No. Guardrails catch mechanical problems — regressions, scope creep, known vulnerability patterns — reliably and without relying on memory. They don't verify that the implementation actually matches the business requirement, which still needs a human reviewer who understands the problem."
  - q: "What's the minimum guardrail setup for a team just starting with AI coding agents?"
    a: "A CI pipeline that already fails the build on a failing test, no agent access to secrets or production systems, a required human reviewer on every pull request, and one shared instructions file describing your conventions. Add query-count assertions, security scanners, and scoped file permissions on top of that baseline."
related:
  - slug: human-guided-coding
    label: "You call it AI-assisted coding, I call it human-guided coding"
  - slug: n-plus-one-queries-in-rails
    label: "How to find and fix N+1 queries in Rails"
---
**Short answer:** a guardrail is anything that catches a mistake regardless of what an AI agent reports about its own work. The useful ones split into four layers — scope (what it can touch), process (how a change lands), automated checks (what CI verifies without being asked), and shared knowledge (what it already knows about your codebase) — and no single layer substitutes for the others.

This is the practical half of [human-guided coding](/blog/human-guided-coding.html): the plan–implement–review loop tells you *who* decides what. Guardrails are *how* you make that split actually hold when the agent is moving fast and nobody's reading every line it touches.

<ul class="layer-stack">
  <li class="layer-row layer-row--scope">
    <span class="layer-row__index">01</span>
    <div class="layer-row__body">
      <span class="layer-row__tag">Scope</span>
      <h4>What it can touch</h4>
      <p>File and directory permissions, no secrets or production access, no force-push.</p>
    </div>
  </li>
  <li class="layer-row layer-row--process">
    <span class="layer-row__index">02</span>
    <div class="layer-row__body">
      <span class="layer-row__tag">Process</span>
      <h4>How a change lands</h4>
      <p>Required PR, required human reviewer, a stated task scope, no self-merge.</p>
    </div>
  </li>
  <li class="layer-row layer-row--automated">
    <span class="layer-row__index">03</span>
    <div class="layer-row__body">
      <span class="layer-row__tag">Automated</span>
      <h4>What's checked by machine, not memory</h4>
      <p>Tests, linting, security scans, query-count assertions — enforced in CI, every time.</p>
    </div>
  </li>
  <li class="layer-row layer-row--knowledge">
    <span class="layer-row__index">04</span>
    <div class="layer-row__body">
      <span class="layer-row__tag">Knowledge</span>
      <h4>What it already knows</h4>
      <p>Shared instructions and architecture notes — fewer avoidable corrections in review.</p>
    </div>
  </li>
</ul>

## 1. Scope guardrails: what it can touch

- No access to `.env`, credentials, or secrets managers.
- No direct connection to a production database — staging or a sandbox only, with migrations reviewed separately.
- File-path restrictions: scope the agent to the module or directory the task actually concerns, not the whole repo.
- No `git push --force`, no direct commits to `main`, no deleting branches.

The pattern underneath all four: the agent should be able to break the sandbox it's working in, and only the sandbox it's working in.

## 2. Process guardrails: how a change lands

- Required pull request, required human reviewer — no self-merge, agent or otherwise.
- Small diffs by default, carried over from the planning phase: a reviewer should be able to read the whole thing in one sitting.
- A fixed task scope stated up front, so "while I was in there, I also refactored X" doesn't silently expand the blast radius.
- Branch protection rules that apply identically whether the commit author is a person or an agent.

## 3. Automated guardrails: what's checked by machine, not memory

This is the layer that matters most, because it doesn't depend on anyone remembering to check. "I added `includes`" is a claim; a CI job that fails when a page's [query count](/blog/n-plus-one-queries-in-rails.html) regresses is a guarantee.

| Check | Catches |
|---|---|
| Linting / static analysis | Style drift, obvious anti-patterns |
| Full test suite, required to pass | Behavior regressions |
| Security scanner, dependency audit | Known vulnerability classes, unsafe patterns |
| Query-count / performance assertions | N+1 regressions, slow endpoints |
| Coverage threshold on the diff | Untested new code paths |

None of these need the agent to self-report honestly. They run the same way regardless of who — or what — opened the pull request.

## 4. Knowledge guardrails: what it already knows

The shared instruction files from the planning phase — `AI_GUIDELINES.md`, `ARCHITECTURE.md`, `CODING_STANDARDS.md` — are a guardrail too, just a softer one. They reduce how often the agent needs correcting in review by giving it the same context a new hire would get on day one. They don't replace the automated checks; they just mean fewer pull requests get bounced for avoidable reasons.

## A concrete example

The task: "add a cancellation flow to subscriptions." The agent's proposed change does three things worth catching, each at a different layer:

- It queries `user.subscriptions.each { |s| s.invoices.unpaid }` in a new admin view. No scope guardrail blocks this — it's an ordinary model file — but the **automated guardrail** does: the query-count check fails the build the moment a second subscription exists.
- It touches a feature-flag config file outside the stated task. The **process guardrail** catches it: the PR description never mentioned that file, so the reviewer asks why before merging, not after.
- It never gets near the `.env` file or a production console, because the **scope guardrail** never gave it a path there to begin with.

Three different layers, three different failure modes, none of them caught by asking the agent whether it checked its own work.

## What guardrails can't do

Guardrails catch the mechanical stuff — regressions, scope creep, the vulnerability classes a scanner already knows about. They don't tell you whether the cancellation logic actually matches your refund policy, or whether the edge case support keeps escalating is handled. That's still the [review phase](/blog/human-guided-coding.html), and it still needs a human who can explain and defend the change. Guardrails lower how often that human has to catch something. They don't remove the need for them to look.

## Minimum viable guardrails to start with

If you're introducing AI coding agents to a team with none of this in place yet, start here before anything fancier:

1. CI already runs the full test suite and fails the build on a failing test — non-negotiable, agent or not.
2. No agent has write access to secrets, `.env`, or a production console.
3. Every change lands through a pull request with a required human reviewer.
4. One shared instructions file in the repo, even a short one, beats five developers prompting five different ways.

Everything else — query-count assertions, security scanners, scoped file permissions — is worth adding, but it compounds on top of those four. It doesn't substitute for them.

<div class="cta-box">
  <p>Introducing AI coding agents to a real codebase and want the guardrails designed properly, not bolted on after something breaks? <em>That's exactly the kind of process work I like owning.</em></p>
  <a href="/#contact" class="btn-solid">Get in touch →</a>
</div>
