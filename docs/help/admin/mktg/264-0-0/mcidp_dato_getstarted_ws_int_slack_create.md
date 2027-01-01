---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3011c35988a9c6e194639e1ea1ca2b3518f91a79063785ee7434d691a7916549
title: Create a Slack Integration for Workspaces in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_ws_int_slack_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_ws_int_slack_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be14ee594f08719adf59e7b091786440a73c7fe5a64f68ca80f8107adeec8f5d
description: Configure Marketing Intelligence Data Pipelines Insights for Slack to send alerts from MDP to Slack. After the integration is set up, users with permissions and access to the workspace can share alerts to Slack.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Slack Integration for Workspaces in MDP

Configure Marketing Intelligence Data Pipelines Insights for Slack to send alerts from MDP to Slack. After the integration is set up, users with permissions and access to the workspace can share alerts to Slack.

1. Click your workspace name, and then the workspace settings gear icon.
2. On the workspace menu, click **Workspace Integration**.
3. Make sure that Slack is turned on.
4. Select **Workspace level**.
5. Name your integration.
6. Select the webhook type
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d46664e68-option" id="d46664e72"><strong class="uicontrol">Single webhook</strong></th><td style="vertical-align:top;" headers="d46664e68-desc d46664e72">One webhook for all channels.</td></tr><tr class=""><th style="vertical-align:top;" headers="d46664e68-option" id="d46664e84"><strong class="uicontrol">Webhook per channel</strong></th><td style="vertical-align:top;" headers="d46664e68-desc d46664e84">Select the channels that your users can send to.</td></tr></tbody></table>
7. Insert your webhook.
8. Set your sharing permissions. By default, sharing permissions are set to **All users**.
9. Select the **Enable predefined sender name and icon** checkbox to allow users to send messages from a predefined display name. Add a display name and a logo. For example, add your name and logo so that users can share it.
10. Click **Save**.