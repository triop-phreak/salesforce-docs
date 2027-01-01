---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b63288e926c35e47c51e61c5a91e0abb1f072cb165813c07da5e19b2facfcfa3
title: Create a Slack Integration for Workspaces in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_ws_int_slack_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_ws_int_slack_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f4eaba890b6818c3304353099126da93fcec275d1f67b90d2ab2dfaaac47f40
description: Configure Marketing Cloud Intelligence Insights for Slack to share dashboard pages and widgets. After the integration is set up, users with permissions and access to the workspace can share dashboard pages and widgets in Slack.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Slack Integration for Workspaces in Marketing Cloud Intelligence

Configure Marketing Cloud Intelligence Insights for Slack to share dashboard pages and widgets. After the integration is set up, users with permissions and access to the workspace can share dashboard pages and widgets in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31615e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31615e38 ">To create workspace integrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31615e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Click your workspace name, and then the workspace settings gear icon.
2. On the workspace menu, click **Integrations**.
3. Make sure that Slack is turned on.
4. Select **Workspace level**.
5. Name your integration.
6. Select the webhook type
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Single webhook</strong></td><td class="slds-cell-wrap">One webhook for all channels.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Webhook per channel</strong></td><td class="slds-cell-wrap">Select the channels that your users can send to</td></tr></tbody></table>
7. Insert your webhook.
8. Set your sharing permissions. By default, sharing permissions are set to **All users**.
9. Select the **Enable predefined sender name and icon** checkbox to allow users to send messages from a predefined display name. Add a display name and a logo. For example, add your name and logo so that users can share it.
10. Click **Save**.