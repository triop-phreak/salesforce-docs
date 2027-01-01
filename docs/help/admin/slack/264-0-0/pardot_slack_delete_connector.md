---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1150cb81d207f8374817667e92becff01921aa5f110f6dd03243867f38191aa
title: Disconnect from Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/pardot_slack_delete_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.pardot_slack_delete_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5db1ae9d1373dfb0fdf68f831303488e4de930f6b1f00f5d10c2071e33e685a
description: You can disconnect the Slack integration by deleting your workspace and channel details in Account Engagement and then deleting the connector.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Disconnect from Slack

You can disconnect the Slack integration by deleting your workspace and channel details in Account Engagement and then deleting the connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Slack (where approved by a workspace admin)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16844e37">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16844e37 ">To disconnect the Slack connector:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16844e37 ">Account Engagement Administrator role</td>
          </tr>
        </tbody>
      </table>

1. Reference the Usage tab for the Slack connector and remove the Slack completion action from all Account Engagement assets.
2. In the Account Engagement Lightning app, select **Account Engagement Settings**, and then **Connectors**.
3. For the Slack connecter, click the ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/resources-global/_corporate/images/gear.png) icon and select **Edit**.
4. On the Channels tab, click the action menu for a channel and select **Delete**. Repeat this step to delete all the channels from your connector.
5. On the Workspace tab, click the action menu for your workspace and select **Delete**.
6. Click **Connectors**, and then click the ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/resources-global/_corporate/images/gear.png) icon for the Slack connector and select **Delete**.

To completely disconnect Salesforce and Slack, remove the Account Engagement app from your Slack workspace and disable Slack in Salesforce Setup. To reconnect or connect with a new workspace, complete the setup process again.

#### See Also

- [_Salesforce Help_: Enable or Disable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US)