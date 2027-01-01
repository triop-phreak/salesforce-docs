---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc06ba429fe99ac82032ccf9ffe187699ad19e3829e956780490df2efed6fe4
title: Rollout Approaches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_rollout_approaches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_rollout_approaches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55127425d422b378380f48aabf47263953febd4f21b68bbcd49d8e66ae3d1a5c
description: There's no single correct way to sequence a Revenue Cloud go-live. The right approach depends on your company's size, complexity, risk tolerance, and the migration strategy. Each of these four approaches represent a different way to migrate to Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Rollout Approaches

There's no single correct way to sequence a Revenue Cloud go-live. The right approach depends on your company's size, complexity, risk tolerance, and the migration strategy. Each of these four approaches represent a different way to migrate to Revenue Cloud.

## Big Bang

All in-scope capabilities go live simultaneously for all affected users in a single maintenance window.

Here are some key aspects of the Big Bang approach.

- The entire revenue team migrates to Revenue Cloud at the same time. There's no period of dual-system operation.
- Run multiple dry-run cutovers in a sandbox so your team can practice the sequence before the production go-live.
- Rollback planning is critical. Define and test your rollback procedure before you commit to a big bang cutover.
- A successful big bang produces the cleanest outcome of one system, one data model, and no ambiguity about where to create records.

## Pilot-First

A representative subset of the business, such as a product line, a geography, or a defined group of sales reps, goes live first. The broader rollout follows after you validate the pilot and resolve any issues.

Here are some key aspects of the Pilot-First approach.

- Choose a pilot scope that genuinely represents the broader environment. A pilot that's too simple doesn't surface the issues that matter for the full rollout.
- Treat the pilot as a process and configuration investment. The pilot produces a tested and validated configuration, and a team that's been through go-live before the broader rollout begins.
- Use feedback from the pilot to shape the process and configuration decisions for subsequent cohorts. The pilot is a learning exercise, not just an early go-live.

## Bridge

All new business goes live in Revenue Cloud immediately. Existing CPQ contracts remain in CPQ. Migrate to Revenue Cloud naturally at renewal or amendment, or through a planned migration cohort over time.

Here are some key aspects of the Bridge approach.

- With this approach, your company immediately realizes Revenue Cloud value for new deals while managing the existing install base at a measured pace.
- [CPQ license retention](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_cpq_license.htm&release=264.0.0&type=5 "Retain at least one active CPQ license throughout the entire migration period in both production and any sandbox where Revenue Cloud is being configured or tested. Retaining the CPQ license ensures that the team can reference, validate against, or roll back to CPQ data when needed.") is important in a bridge strategy. The existing install base continues to require CPQ access until each record is migrated.
- Your team operates two systems in parallel for a period. Provide clear guidance for sales and operations teams on which system handles which transaction type. See [Managing Coexistence During the Transition Period](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_overlap_period.htm&release=264.0.0&type=5 "Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning.").
- Maintain renewal automation and asset management for contracts originating from CPQ in CPQ, until you migrate those records to Revenue Cloud.

## Cohort-Based

Rather than going live across the entire business at once, organize the rollout into defined cohorts. Each cohort goes through the full go-live process independently, with learnings from each cohort informing the next.

Here are some key aspects of the Cohort-Based approach.

- Common segmentation approaches include by geography or legal entity, by customer segment, or by selling motion (direct vs. partner channel).
- Each cohort is a contained go-live event with its own data migration, integration testing, user acceptance testing (UAT), and cutover plan.
- By the time subsequent cohorts go live, your team has run the process multiple times and the configuration is well-understood. This experience tends to produce progressively smoother go-live events.
- Cohort-based rollout is a natural fit for multi-region or multi-entity companies where regional differences in pricing, tax, or fulfillment mean that each cohort has genuinely distinct requirements.