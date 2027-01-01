---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a057453d1c33fe96a76a6016e8bfecf85618ce5ae9aa7474131101a94abef0b5
title: Use Slash Commands in Leads and Referrals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_collaborate_leads_referrals_slash_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_collaborate_leads_referrals_slash_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47a09698d09a05d61121de870751bbac5aa036f1ccecc5bef6e3bd201e69020c
description: Create a lead or referral by using the Slack slash command. The shortcut slash command is available in the Financial Services Cloud for Slack app where Leads and Referrals is turned on.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Use Slash Commands in Leads and Referrals

Create a lead or referral by using the Slack slash command. The shortcut slash command is available in the Financial Services Cloud for Slack app where Leads and Referrals is turned on.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13956e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13956e48 ">To use Salesforce with Slack:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13956e48 ">Connect Salesforce with Slack</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13956e48 ">To use Action Plans:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13956e48 ">
              <p>Financial Services Cloud Extension permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>
          </tr>
        </tbody>
      </table>

In Slakc, enter the slash command in the text box field to get started.

  
| Slash Command | Supported In | Details |
| --- | --- | --- |
| /finserv create lead | Channel, App | Create a lead or referral. |

1. In Slack, open the Financial Services Cloud app.
2. In the text box, type the /finserv create lead slash command.
3. Select a record type, and click **Next**.
4. Enter the lead information, and click **Save**.
    
    ![Slack new lead or referral](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_lead_referral_new.png)