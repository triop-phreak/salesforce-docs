---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b331d977335dffb8fb992d960363d09797570ebb1bfb255b7a17aa92f5e47bbe
title: Control Which Fields Receive Autonomous Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_agents_sales_management_pipeline_management_custom_auto_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sales_management_pipeline_management_custom_auto_updates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca9a7d7ad9b12d329a2d1ce70e24d24dc9b8077243b35b7be09832925b49a91
description: Specify the individual fields that the Sales Management agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.
products:
  - Cross Cloud
release: "262"
---
# Control Which Fields Receive Autonomous Updates

Specify the individual fields that the Sales Management agent can update on the seller’s behalf by modifying the Process Field Update Suggestions flow. Give your agent the ability to update certain fields on its own while it continues to generate suggestions for other fields.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Agentforce for an Industry add-on license, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.

**When:** This change became available starting in April 2026.

**How:** In the Process Field Update Suggestions flow, specify the fields that you want the agent to update in the Field API Names for Custom Autonomous Updates parameter on the Get or Execute Field Update Suggestion action element.

#### See Also

- [_Salesforce Help:_ Specify the Fields That an Agent Can Update Autonomously](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_custom_autonomous_updates.htm&language=en_US)