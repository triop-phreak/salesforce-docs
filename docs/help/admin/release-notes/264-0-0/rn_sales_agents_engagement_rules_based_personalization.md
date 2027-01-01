---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec2440d9151aa17d2ca4ff6c0421cf147be8aaec09fd152a1433b05bd1b04506
title: Tell Your Engagement Agent How to Adapt Its Approach with Custom Engagement Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agents_engagement_rules_based_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_engagement_rules_based_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2650613e33e32a0fe650a13d00693f320dea325d87c74bb0b8c7e4a3c5de7b95
description: Add your own engagement rules for leads and contacts that meet specific criteria important to your business. Your Engagement agent adjusts its messaging for those prospects according to the instructions you provide for each criterion. For example, tell your agent to mention that your company is local when engaging with prospects in New York state.
products:
  - Cross Cloud
release: "264"
---
# Tell Your Engagement Agent How to Adapt Its Approach with Custom Engagement Rules

Add your own engagement rules for leads and contacts that meet specific criteria important to your business. Your Engagement agent adjusts its messaging for those prospects according to the instructions you provide for each criterion. For example, tell your agent to mention that your company is local when engaging with prospects in New York state.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales Cloud and the Agentforce Engagement add-on. Setup for agents is available on the desktop site.

**When:** This change is available beginning December 11, 2026.

**How:** Add your custom engagement rules in Agent Setup. The agent evaluates rules in numerical order. The agent only uses instructions from the first rule that matches a lead or contact. The agent must have field-level access to the fields in your engagement rules.

![The Custom Engagement Rules section of Engagement Agent Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_sales_agent_engagement_custom_rules.png)