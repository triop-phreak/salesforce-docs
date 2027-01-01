---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 033bd26a6eac7b4b4e9407d8018164a02b8971b95a38f885f4142b307e552fe0
title: Turn On Sales Cloud in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_set_up_agentforce_sales_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_set_up_agentforce_sales_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7215bbe2ed11b4902df2ea8de6698bd76a7ebdb6b5800171de2c819b97848c30
description: Before you can use Sales Cloud in Slack, turn it on from its Salesforce Go page.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Turn On Sales Cloud in Slack

Before you can use Sales Cloud in Slack, turn it on from its Salesforce Go page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: Sales Cloud <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Agentforce
                  1</strong>, and <strong>Developer</strong> editions</p>
              <p style="margin-bottom:0;">Requires: <strong>Slack Business+</strong> or higher editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5945e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5945e78 ">To turn on Sales Cloud in Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5945e78 ">Salesforce Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note If you're a Salesforce admin but not a Slack admin, turning on Sales Cloud in Slack sends an approval request to your Slack admin. After they approve it, Salesforce automatically installs the Model Context Protocol server.

1. From the home page, select **Settings** (gear icon) in the top-right corner.
2. Select **Salesforce Go**.
3. Search for and select **Agentforce Sales in Slack**.
4. From the Agentforce Sales in Slack Go page, select **Get Started**.
5. Turn on the **Turn on Agentforce Sales in Slack** setting.
6. To connect your Slack CRM workspace, select **Go to Guided Slack Setup**.
7. Turn on Agentforce for Sales.
    
    To turn on Agentforce for Sales and Pipeline Management, select **Go to Agentforce for Sales**. Complete the Manage Your Agent configuration, which enables the sales agent to recommend updates to opportunity fields.
8. Turn on the Enable Agentforce Sales Connector setting to install the Agentforce Sales MCP server directly into Slack's MCP client.

Slack users now have access to Sales Cloud in Slack. After you turn on the Agentforce Sales MCP server, it exposes its tools, such as Pipeline Management, to every connected Slack workspace user. Any of those Slack users can call the server and its tools, but each user sees only the data that their existing Salesforce permissions allow.

To turn on Sales Cloud in Slack within Slackbot, open a chat with Slackbot, select the **Apps** icon (plug), and then select the **platform.agentforce-sales-slackbot** MCP server.

For more information, see [Use Slackbot to work with other apps from Slack](https://slack.com/help/articles/52462803708819-Use-Slackbot-to-work-with-other-apps-from-Slack).