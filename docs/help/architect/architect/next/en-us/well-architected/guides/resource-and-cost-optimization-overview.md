---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c387fad73146565a6b72002f57ed6dfcc56a22822d1300bce2432541b3d752bb
title: Resource and Cost Optimization — Patterns
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 075b36442c0a16c9a753b260bcb0b42aca9f20d93cb07a8696d27e62c9393b5c
products:
  - Well-Architected Framework
  - Architect Site Content Repo
---
# Resource and Cost Optimization — Patterns

The Resource and Cost Optimization pillar focuses on efficient architecture, code quality, and optimal resource utilization to maximize platform capabilities, together with governance and cost awareness to align spend with the business value delivered. These patterns turn the pillar's design principles into concrete, reviewable practices: what to look for in a solution, what good looks like, and the anti-patterns that undermine it.

## Design Principles

These patterns put the Resource and Cost Optimization pillar's design principles into practice. Read them alongside the [Resource and Cost Optimization pillar](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization.md) for the full guidance behind each one.

- **Optimize for total cost of ownership** — evaluate decisions across the full lifetime cost, not short-term cost minimization.
- **Align spend with business value** — connect every investment to a measurable business outcome so you can spot spend that no longer earns its return.
- **Design within platform limits** — treat governor limits as architectural constraints embraced from initial design, with margin for growth.
- **Optimize the resources you already pay for** — maximize the throughput and efficiency of provisioned assets before buying more capacity.
- **Right-size licensing and consumption to actual use** — match each user to the license their work requires and design automations to invoke metered services efficiently.
- **Establish financial governance and cost-aware culture** — bring cost-benefit analysis into design decisions as a shared responsibility, not an after-deployment discovery.
- **Practice continuous optimization** — monitor spending and consumption continuously, because waste accumulates gradually and priorities evolve.

## How to Use These Patterns

Each category pairs **patterns** (what good looks like) with **anti-patterns** (what to avoid), organized so you can review a solution area by area. Start from the optimization outcome you need:

- **Designing an efficient solution shape?** Use **Architecture** for scalable architecture, data model design, and integration efficiency.
- **Tightening the code itself?** Use **Code Quality** for bulkification, governor limit optimization, and performance best practices.
- **Controlling license spend?** Use **License Management** for license optimization, user assignment, and entitlement management.
- **Reducing storage and API consumption?** Use **Storage and API Optimization** for data archival, storage efficiency, and API call reduction.
- **Establishing cost oversight?** Use **Governance** for cost tracking, budget controls, usage monitoring, and build-vs-buy decisions.
- **Operating agents in production?** Use **Agentic Patterns** for token efficiency, model selection, credit consumption, and agent cost monitoring.

## Pattern Categories

### [Agentic Patterns](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
Resource and cost optimization patterns for agentic systems including token efficiency, model selection, agent resource management, credit consumption, TCO modeling, and agent cost monitoring.

### [Architecture](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
Patterns for scalable architecture, data model design, integration efficiency, and system optimization.

### [Code Quality](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
Patterns for efficient code, bulkification, governor limit optimization, and performance best practices.

### [License Management](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
Patterns for license optimization, user assignment, feature licensing, and entitlement management.

### [Storage and API Optimization](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
Patterns for data archival, storage efficiency, API call reduction, and integration optimization.

### [Governance](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
Patterns for cost tracking, budget controls, usage monitoring, cost allocation, and build vs buy decisions.

## Related Resources

- [Resource and Cost Optimization pillar](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/resource-and-cost-optimization.md) — the design principles and architectural guidance these patterns implement
- [Resource and Cost Optimization for the Agentic Enterprise](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) — optimization guidance for agent-based solutions
- [Well-Architected Framework](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/framework.md) — how Resource and Cost Optimization fits alongside the other pillars
- [Patterns and Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/well-architected/guide/patterns-and-anti-patterns.md) — the full pattern library across all pillars
