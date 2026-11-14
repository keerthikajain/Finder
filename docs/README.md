# Finder documentation

Start with the [project README](../README.md). This folder contains implementation guides, acceptance criteria and supporting technical notes for Finder's single-instance pilot.

## For challenge reviewers

- [Reviewer access and self-service workspaces](challenge_reviewer_signup.md) — how judges can explore the application
- [Store and picking workflow](store_workflow.md) — owner setup, imports, search, confirmations and location/stock semantics
- [Demo walkthrough](warehouse_demo.md) — illustrative multi-category demonstration with synthetic records
- [Demo and interview preparation](demo_and_interview.md) — earlier prototype-oriented talk track; adapt to the current build
- [Challenge compliance checklist](compliance_checklist.md) — verify against the latest official submission requirements before relying on it

## Setup, testing and release

- [Deployment guide](deployment.md) — Docker, persistent SQLite, HTTPS and backend Gnani secrets
- [Release checklist](release_checklist.md) — functional/manual acceptance
- [Voice test plan](voice_testing.md) — speech workflows, errors and real-device checks
- [Product release acceptance](product_release_acceptance.md) — production gate and scope
- [Security review](security_review_2026-11-08.md) — source-level security review, not a penetration test
- [Store validation](store_validation.md) — historical test evidence; rerun the current suite

## Technical reference

- [Engineering decisions](engineering_decisions.md)
- [Data contract](data_contract.md)
- [Synthetic catalogue](synthetic_catalogue.md)
- [Gnani API research](api_research.md)
- [Multilingual matching](multilingual_matching.md)
- [Query-time multilingual search](query_time_multilingual_search.md)
- [Account and tour background](accounts_and_tour.md)

## Older release context

These files are preserved for technical traceability but **may not describe the latest interface**:

- [Warehouse release notes](warehouse_release.md)
- [Public challenge preview design](public_challenge_preview.md)
- [Pre-delivery product audit](pre_delivery_product_audit_2026-11-08.md)

**Important:** The source code and current automated tests take precedence over older design notes. Live Gnani, phone microphone/camera and HTTPS hosting must be tested before claiming acceptance. No real customer records are required for the synthetic challenge demonstration.
