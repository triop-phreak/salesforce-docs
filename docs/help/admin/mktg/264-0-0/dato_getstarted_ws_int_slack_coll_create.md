---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d88aebeeffaef5ab289e9d4b7bcc58feb78a6a35eab01e7433f2567f9fd53f07
title: Create Slack Integration for Collections in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_ws_int_slack_coll_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_ws_int_slack_coll_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f807877fbac259bb39c78c4f9debbed66e9b520e993ddbb0b87456e3dc7c2a5e
description: Configure Marketing Cloud Intelligence Insights for Slack to share dashboard pages and widgets. After the integration is set up, users with permissions and access to the collection can share dashboard pages and widgets in Slack.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create Slack Integration for Collections in Marketing Cloud Intelligence

Configure Marketing Cloud Intelligence Insights for Slack to share dashboard pages and widgets. After the integration is set up, users with permissions and access to the collection can share dashboard pages and widgets in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101034e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101034e38 ">To create workspace integrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101034e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Click your workspace name, and then the workspace settings gear icon.
2. On the workspace menu click **Integrations**.
3. Make sure that Slack is turned on.
4. Select **Collection level**.
5. Name your Integration.
6. Select a collection from the dropdown. After you add a collection integration, that collection is unavailable and can’t be selected.
7. Select the webhook type:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Single webhook</strong></td><td class="slds-cell-wrap">One webhook for all channels.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Webhook per channel</strong></td><td class="slds-cell-wrap">Select the channels that your users can send to</td></tr></tbody></table>
8. Insert the webhook.
9. Add the channel name.
10. Set sharing permissions. By default, sharing permissions are set to **All users**.
11. Save your integration.

To create a webhook for your integration, see [Slack incoming webhook](https://slack.com/marketplace/A0F7XDUAZ-incoming-webhooks).

Here’s a video about configuring your Slack integration: