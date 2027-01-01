---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78bf31873ce50f40545cc32e55226385f4f78afccf62f9dfd460a9891c28c8e9
title: Control How Often Prospecting Agent Researches the Same Company
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agents_prospecting_repeat_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_prospecting_repeat_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6af222c5a7541b47fedcccc72ae63235850324acf9c17b915e96954426908226
description: Prevent duplicate prospects by having your agent pause researching a company after finding a set number of prospects.
products:
  - Cross Cloud
release: "264"
---
# Control How Often Prospecting Agent Researches the Same Company

Prevent duplicate prospects by having your agent pause researching a company after finding a set number of prospects.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.

**When:** This change is available in mid November.

**How:** In agent configuration, open Advanced Prospecting Settings. Under Limit Repeated Prospecting, turn on **Company Frequency**, then specify the maximum number of prospects and the pause duration in months before researching the company again.

![The Company Frequency toggle turned on, with fields to pause prospecting on a company for 3 months after finding 15 prospects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_sales_prospecting_company_limits.png)

#### See Also

- [_Salesforce Help:_ Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_parent.htm&type=5&language=en_US)