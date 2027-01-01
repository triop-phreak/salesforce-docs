---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38caf85782cf70c270302a6c3bdef960ffe0a8c3c60d9b87c015876f8725614b
title: Configure the Sales Record Creation Subagent to Generate Sales Contacts or Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/asa_lead_generation_alt_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.asa_lead_generation_alt_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efc4955d980b5c3d2080ea8f7ce5b42bcd5260dd00640ce514c658d2b4fd4b6e
description: By default, the Sales Record Creation subagent includes the Create Sales Leads action. You can change the topic to generate contacts or person accounts instead.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Configure the Sales Record Creation Subagent to Generate Sales Contacts or Person Accounts

By default, the Sales Record Creation subagent includes the Create Sales Leads action. You can change the topic to generate contacts or person accounts instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

1. On the Agentforce Agents setup page, open the agent that you want to use for contact or person account creation in Agentforce Builder.
2. If the agent is active, deactivate it.
3. On the Subagents tab, select **Sales Record Creation**.
4. In Subagent Configuration, click **New Version**.
5. Click **New**, and select **Create Sales Contact** or **Create Sales Person Account** action.
6. Remove the Create Sales Lead action.
7. Save your changes. These changes apply only to this agent.