---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f05a93b0e9e47f720ea0e9c4cadd5aae065be73eb9b81b4ede2ae52d24fd122
title: Refine Agent Accuracy with More Business Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_sm_biz_pref_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_sm_biz_pref_limit.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84b5959d90ffd16fe46657a744f6ef9a1b0402acc4ef0e142eb2b51bbe3ef82c
description: You can now add up to 50 business preferences to your semantic model. This gives you more flexibility to define your organization's unique terminology and data logic. While this increase from 20 allows for more granular guidance, remember that preferences add tokens to the agent's prompt. Because larger prompts can increase response times, we recommend prioritizing concise, high-value instructions to minimize latency.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Refine Agent Accuracy with More Business Preferences

You can now add up to 50 business preferences to your semantic model. This gives you more flexibility to define your organization's unique terminology and data logic. While this increase from 20 allows for more granular guidance, remember that preferences add tokens to the agent's prompt. Because larger prompts can increase response times, we recommend prioritizing concise, high-value instructions to minimize latency.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions.

**When:** This update is available starting in January 2026.

**How:** In the Semantic Model Builder, add up to 50 preferences to guide the agent's interpretation, output, and formatting.

#### See Also

- [_Salesforce Help_: Best Practices for Adding Business Preferences](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_biz_preferences_bestp.htm&language=en_US)