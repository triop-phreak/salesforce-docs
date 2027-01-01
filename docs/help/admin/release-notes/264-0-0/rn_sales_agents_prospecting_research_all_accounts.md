---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34de7208fd31ec24f75360bd13287bfb3a26b11d58270c8b14a898c34dac7986
title: Research All Accounts On Every Prospecting Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agents_prospecting_research_all_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_prospecting_research_all_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7b4b441e2813877f36d4e9338b88c103fd6b5c37b16be4daa1adb32d18d4f84
description: By default, your agent waits 30 days before researching a company again. Now you can instruct the agent to research all accounts from your data sources during every run and ignore that 30-day pause. Use this when you want the agent to revisit companies that would otherwise be paused.
products:
  - Cross Cloud
release: "264"
---
# Research All Accounts On Every Prospecting Run

By default, your agent waits 30 days before researching a company again. Now you can instruct the agent to research all accounts from your data sources during every run and ignore that 30-day pause. Use this when you want the agent to revisit companies that would otherwise be paused.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.

**When:** This change is available in early November.

**How:** Turn on **Research All Accounts on Every Run** in the Advanced Prospecting Settings window of Assign Prospects during the agent’s configuration.

![The setting to turn on the research all accounts on every run feature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_prospecting_research_all_accounts.png)

When enabled, the agent will automatically research all accounts for all runs.

#### See Also

- [_Salesforce Help:_ Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_parent.htm&type=5&language=en_US)