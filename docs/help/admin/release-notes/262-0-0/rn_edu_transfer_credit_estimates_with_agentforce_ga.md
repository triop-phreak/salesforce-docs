---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23958563d7a5dd33d6acde6cda129b12c403834f29fdf61728703f22ea139441
title: Provide Transfer Credit Estimates to Prospective Students with Agentforce (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_transfer_credit_estimates_with_agentforce_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_transfer_credit_estimates_with_agentforce_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69adffc75066ceefba439c1ed90832706c43adea3eebc9d456e243df5d40d890
description: Help prospective students with application decisions by making transfer credit estimates readily accessible in the Transfer Credit Agent, now generally available. Estimate credits that are transferable into an institution or learning program right in an agent session to reduce response time for evaluations. Save previous estimates to give students continuous access.
products:
  - Cross Cloud
release: "262"
---
# Provide Transfer Credit Estimates to Prospective Students with Agentforce (Generally Available)

Help prospective students with application decisions by making transfer credit estimates readily accessible in the Transfer Credit Agent, now generally available. Estimate credits that are transferable into an institution or learning program right in an agent session to reduce response time for evaluations. Save previous estimates to give students continuous access.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Performance, and Developer editions where the Education Cloud license and the applicable Agentforce add-on licenses are enabled.

**When:** The Transfer Credit Agent is generally available starting in June 2026.

**Who:** Users with the Education Cloud Full Access permission set can configure the Transfer Credit Agent. Unauthenticated guest users can use the Transfer Credit Agent, but only the users with verified email addresses can receive and save transfer credit estimates.

**How:** The Summer '26 release includes more field-level access requirements. If you have a beta version of the Transfer Credit Agent, update access to these fields in your cloned Education Cloud AI Agent Access permission set.

- Learning: Read for Previous Learning Version, Revised Learning Version, Learning System ID, and Version
- Learning Course: Read for Previous Learning Version, Revised Learning Version, Learning System ID, and Version
- Learning Equivalency: Read for Status

#### See Also

- [_Salesforce Help_: Transfer Credit Agent for Education Cloud (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_transfer_credit_agent.htm&language=en_US)
- [_Salesforce Help_: Set Up Transfer Credit Agent (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credit_agent.htm&language=en_US)