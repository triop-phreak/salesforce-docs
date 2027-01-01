---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9e10bb76580c02d4049604ab12ce5019b18284f122b94e2527b37d8e96eaa3
title: Explore Data with Agents in Personal Orgs (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_agents_exploratory_org_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_exploratory_org_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a473252a7dfb945e0f1e8a9cf5312d8b32009dbe35a88356aae689fdf1f80409
description: Sync Concierge and the SDM Agent to a Personal org so that analysts can experiment with agent-assisted analytics without affecting production. Agent metadata syncs when you create the Personal org or turn on AI features. If an agent changes after the initial sync, turn AI features off and on to bring the latest agent metadata into the Personal org.
products:
  - Cross Cloud
release: "264"
---
# Explore Data with Agents in Personal Orgs (Generally Available)

Sync Concierge and the SDM Agent to a Personal org so that analysts can experiment with agent-assisted analytics without affecting production. Agent metadata syncs when you create the Personal org or turn on AI features. If an agent changes after the initial sync, turn AI features off and on to bring the latest agent metadata into the Personal org.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Setup, verify that Agentforce Agents is on, then from Tableau Next Setup turn on **Turn On AI Feature**. Concierge and the SDM Agent become available in the Personal org after approximately five minutes.

#### See Also

- [Meeting Concierge](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_overview.htm&language=en_US)