---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4de725b5d6c752813b9313883736db4644785dfa0826fc1e3342e88ea8064082
title: Use Data 360 Credits for Enriched Indexing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_enriched_index_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_enriched_index_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be756cc7cd29ec3d5e8eacc99a56eedc39cd5cab09e12492d5e422c2f9b20b8d
description: When you turn on and build an Enriched Search Index, Data 360 reports usage against the Intelligent Processing usage type. Previously, LLM calls that generated enriched chunks were billed under the Agentforce Generative AI usage type as Standard Prompts.
products:
  - Cross Cloud
release: "264"
---
# Use Data 360 Credits for Enriched Indexing

When you turn on and build an Enriched Search Index, Data 360 reports usage against the Intelligent Processing usage type. Previously, LLM calls that generated enriched chunks were billed under the Agentforce Generative AI usage type as Standard Prompts.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting October 2026.

**How:** This update requires no additional setup. Continue to create vector and hybrid search indexes with enriched chunks. In Digital Wallet, review consumption for the Data 360 Intelligent Processing usage type.