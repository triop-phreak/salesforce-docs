---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2c03b6b61515d4fb1106d682be224b1cba02e4705b616f9116e2aa53921cee3
title: New Tag Limits for GenAIRequestTag Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_agentforce_session_trace_tag_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_session_trace_tag_limit.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdb048b40a941849dfad6ab1334b80436faa390172676d3b8ae2306a4ebe2c25
description: For GenAIRequestTag queries in Einstein generative AI audit and feedback, Salesforce now enforces a maximum of 20 individual rows written per LLM request. Tags that exceed that limit appear in a single REMAINDER_TAGS row containing a JSON array. This improvement reduces consumption of Data 360 credits and streamlines data storage.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Tag Limits for GenAIRequestTag Queries

For GenAIRequestTag queries in Einstein generative AI audit and feedback, Salesforce now enforces a maximum of 20 individual rows written per LLM request. Tags that exceed that limit appear in a single `REMAINDER_TAGS` row containing a JSON array. This improvement reduces consumption of Data 360 credits and streamlines data storage.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting April 10, 2026.

**How:** Previously created SQL queries that filter by `tag__c` don't use overflow tags as individual rows. Update these queries to parse the `REMAINDER_TAGS` JSON value. Any dashboards, reports, or Data Cloud recipes that assume the one-row-per-tag approach can return incomplete results rather than errors.

#### See Also

- [_Salesforce Help_: Share Insights from Einstein Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_analytics.htm&type=5&language=en_US)