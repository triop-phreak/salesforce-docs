---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8633ec6c62b43ff2e1f86e5af06fa6db7f2454794bc60ed68f0f65e9aaddf3c9
title: Control Which Fields Receive Autonomous Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_agents_sales_management_pipeline_management_custom_auto_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sales_management_pipeline_management_custom_auto_updates.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49bee2a89e7c113cddfd8e37750ccef3cf533ac64dc0f87546f20d7a5e0eef7e
description: Specify the individual fields that the Sales Management agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control Which Fields Receive Autonomous Updates

Specify the individual fields that the Sales Management agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Agentforce for an Industry add-on license, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.

**When:** This change is available starting in early April 2026.

**How:** In the Process Field Update Suggestions flow, specify the fields that you want the agent to update in the Field API Names for Custom Autonomous Updates parameter on the Get or Execute Field Update Suggestion action element.

#### See Also

- [_Salesforce Help:_ Specify the Fields That an Agent Can Update Autonomously](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_custom_autonomous_updates.htm&language=en_US)