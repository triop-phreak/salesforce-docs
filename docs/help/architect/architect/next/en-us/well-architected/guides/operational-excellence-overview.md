---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 931129e138b35fdfb1bdbf3566cffb97aa9c1d41cb73b007152f53bc2e1bff95
title: Operational Excellence — Patterns
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/well-architected/guides/operational-excellence-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 843ebc1f91dd25fcf49ee8deb346ac74a82ba6093653d4c516197bbf2dcfcb76
products:
  - Well-Architected Framework
  - Architect Site Content Repo
---
# Operational Excellence — Patterns

The Operational Excellence pillar focuses on automation, DevOps practices, observability, monitoring, and incident management, so operations run smoothly and recover rapidly. These patterns turn the pillar's design principles into concrete, reviewable practices: what to look for in a solution, what good looks like, and the anti-patterns that undermine it.

## Design Principles

These patterns put the Operational Excellence pillar's design principles into practice. Read them alongside the [Operational Excellence pillar](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence.md) for the full guidance behind each one.

- **Evolve with observability** — design instrumentation, monitoring, and telemetry from the initial version rather than retrofitting it after problems emerge.
- **Standardize operational procedures** — version configuration and operational procedures in source control so they run consistently and reduce configuration drift.
- **Embrace DevOps culture** — break down silos between development, operations, and business teams through shared responsibility for outcomes.
- **Automate for efficiency** — automate repetitive operational tasks to eliminate manual work, reduce errors, and let operations scale.
- **Learn from all operational events** — extract learning from incidents, near-misses, and successes through blameless postmortems and operational telemetry.

## How to Use These Patterns

Each category pairs **patterns** (what good looks like) with **anti-patterns** (what to avoid), organized so you can review a solution area by area. Start from the operational outcome you need:

- **Gaining visibility into system behavior?** Use **Observability** for logging, monitoring, tracing, alerting, and system visibility.
- **Eliminating manual operations?** Use **Automation** for process automation, infrastructure as code, and removing repetitive work.
- **Shipping changes safely and often?** Use **DevOps** for CI/CD pipelines, version control, testing automation, and deployment strategies.
- **Preparing to detect and resolve incidents?** Use **Incident Management** for detection, response procedures, and postmortems.
- **Getting better over time?** Use **Continuous Improvement** for DORA metrics, operational reviews, readiness reviews, and a learning culture.
- **Operating agents in production?** Use **Agentic Patterns** for agent lifecycle management, deployment automation, and operational monitoring.

## Pattern Categories

### [Agentic Patterns](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-agentic-patterns.md)
Operational excellence patterns for agentic systems including agent lifecycle management, deployment automation, and operational monitoring.

### [Automation](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-automation-patterns.md)
Patterns for process automation, infrastructure as code, and eliminating manual operations.

### [Continuous Improvement](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-continuous-improvement-patterns.md)
Patterns for DORA metrics, retrospectives and operational reviews, operational readiness reviews, and building a learning culture.

### [DevOps](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-devops-patterns.md)
Patterns for CI/CD pipelines, version control, testing automation, and deployment strategies.

### [Incident Management](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-incident-patterns.md)
Patterns for incident detection, response procedures, postmortems, and continuous improvement.

### [Observability](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence-observability-patterns.md)
Patterns for logging, monitoring, tracing, alerting, and system visibility.

## Related Resources

- [Operational Excellence pillar](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/operational-excellence.md) — the design principles and architectural guidance these patterns implement
- [Operational Excellence for the Agentic Enterprise](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-operational-excellence.md) — operational guidance for agent-based solutions
- [Well-Architected Framework](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/framework.md) — how Operational Excellence fits alongside the other pillars
- [Patterns and Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/patterns-and-anti-patterns.md) — the full pattern library across all pillars
