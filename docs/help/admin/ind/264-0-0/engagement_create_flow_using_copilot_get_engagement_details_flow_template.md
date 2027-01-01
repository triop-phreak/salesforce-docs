---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57515c580a0f9fa12db45d4df5909ce8a2cea38e366f49329d5f6970b6301f3c
title: "Create a Flow by Using the Service Innovations Einstein Copilot: Get Engagements Details Template"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/engagement_create_flow_using_copilot_get_engagement_details_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.engagement_create_flow_using_copilot_get_engagement_details_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf5f4a2bd0846d4a1b6087d473d54e1318c57310c6c51b77a9073e6e2da27bc3
description: Create a custom engagements data retrieval flow to meet your business requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Flow by Using the Service Innovations Einstein Copilot: Get Engagements Details Template

Create a custom engagements data retrieval flow to meet your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Industries Service Excellence add-on license and optionally, Salesforce Voice or Digital Engagement add-on licenses</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, on the All + Templates tab, select the **Service Innovations Einstein Copilot: Get Engagements Details** flow, and then click **Create**.
4. Modify the flow to meet your business requirements, and save your changes.
    
    You can extend the flow to get engagement records from the Contact and Lead object types. To get the engagement records, replace the getEngagements invocable action with a new invocable action in the Service Innovations Einstein Copilot: Get Engagements Details flow. To create an invocable action, see [Considerations for the Get Engagements Invocable Action](https://help.salesforce.com/s/articleView?id=ind.engagement_get_engagements_invocable_action_considerations.htm&release=264.0.0&type=5 "Review the considerations when you use the Get Engagements invocable action.").
5. Enter the flow label and API name, and save the flow.
6. Activate the flow.