---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 046786db1118bec279c5e69ba6eba2a2e1e1de298b19093ab15b86a265a1805f
title: Orchestrate Multi-Year Deals with Time-Aware Fulfillment Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_adv_amendments_time_aware_decomp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_adv_amendments_time_aware_decomp.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f20b8073935bd4b93e7e6e349f6c2dee5c4452b8501088d9ded9d65c36abe90c
description: Decompose order line items of complex, multi-year deals into fulfillment line items based on fulfillment asset configurations, such as quantity and attribute values, for a specific period. This timeline-based decomposition aligns fulfillment with effective dates rather than static snapshots, supporting additions, cancellations, and renewals without complex workarounds.
products:
  - Cross Cloud
release: "262"
---
# Orchestrate Multi-Year Deals with Time-Aware Fulfillment Assets

Decompose order line items of complex, multi-year deals into fulfillment line items based on fulfillment asset configurations, such as quantity and attribute values, for a specific period. This timeline-based decomposition aligns fulfillment with effective dates rather than static snapshots, supporting additions, cancellations, and renewals without complex workarounds.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**When:** The Time-Aware Fulfillment Assets feature is available starting in late May 2026.

**How:** Turn on the Time-Aware Fulfillment setting. Dynamic Revenue Orchestrator uses the Fulfillment Asset State Period object to track changes over time. You can fulfill time-aware and time-agnostic data simultaneously. Redesign your orchestration to work with the time-aware decomposition output.

#### See Also

- [_Salesforce Help_: Configure Steps for Future Execution](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment.htm&language=en_US)