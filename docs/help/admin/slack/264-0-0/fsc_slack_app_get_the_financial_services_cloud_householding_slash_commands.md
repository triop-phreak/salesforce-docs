---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2adfbef40e66a0a8599cf07ac4dff31aabdd904016ba59a510b485f7c1308cda
title: Use Slash Commands in Household Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_get_the_financial_services_cloud_householding_slash_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_get_the_financial_services_cloud_householding_slash_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba4128fa65c6bf6c25db7e8d798a5a73d0696f4b75a03e40bc197a270cdf33a
description: "View a household account and household members by using Slack slash commands. These shortcut slash commands are available in the Financial Services Cloud for Slack app for your Household Channels. Enter the slash commands into the text field:"
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Use Slash Commands in Household Channels

View a household account and household members by using Slack slash commands. These shortcut slash commands are available in the Financial Services Cloud for Slack app for your Household Channels. Enter the slash commands into the text field:

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7556e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7556e48 ">To use Salesforce with Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7556e48 ">Connect Salesforce with Slack</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7556e48 ">To use Lead and Referral in Slack</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7556e48 ">
              <p>Financial Services Cloud Extension permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>
          </tr>
        </tbody>
      </table>

Financial Services Cloud for Slack Slash Commands   
| Slash Command | Supported In | Details |
| --- | --- | --- |
| /finserv view household | Channel, App | View a household account in a Household channel. |
| /finserv view household members | Channel, App | View members of a household account in a Household channel. |

1. In Slack, open the Financial Services Cloud app.
2. Go to a Household channel.
3. Type the slash command.
4. Press Enter to view the household details.
    
    ![View household details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_slash_household.png)