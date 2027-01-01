---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36aca83844ddd2c516f38eb5bd7fbe1d78ec8553528ae3c0c1f9f5ffd9307802
title: Pause Memory Extraction for an Agent Without Losing Existing Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_toggle_memory_curation_off.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_toggle_memory_curation_off.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec8b42e3fc50ff96ff271e4d22ae33e35b9cc5cf029e4300a257d824749bca84
description: Stop generating summaries, facts, and preferences from an agent’s conversations while the memories it already has stay available. Turn off automatic memory extraction for an agent in Agent Context Engine (ACE) during compliance reviews, in test environments, or when you want to write memories only through the API. Other agents in the same data space keep extracting memories as usual.
products:
  - Cross Cloud
release: "264"
---
# Pause Memory Extraction for an Agent Without Losing Existing Memories

Stop generating summaries, facts, and preferences from an agent’s conversations while the memories it already has stay available. Turn off automatic memory extraction for an agent in Agent Context Engine (ACE) during compliance reviews, in test environments, or when you want to write memories only through the API. Other agents in the same data space keep extracting memories as usual.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions. Not available in Government Cloud.

**When:** This feature is available on a rolling basis starting in October 2026.

**How:** In Data 360, under Agent Configuration, select the agent, turn off **Automatic Memory Extraction**, and save. Through the API, set automaticMemoryExtraction to false in the agent registration.

#### See Also

- [_Salesforce Developers_: Memory Extraction](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-summary-generation.html)