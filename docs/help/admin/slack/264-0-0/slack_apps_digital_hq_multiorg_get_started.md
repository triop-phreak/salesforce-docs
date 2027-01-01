---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfdd7e744779d123bd08e830578b4fa55666fe2899d7a6ccb1bac58d09fa348b
title: Get Started with Multi-Org Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_multiorg_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_multiorg_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edc796a5fc2f1d28514406d42855d581ab0a8a3aebaec69e3fc99b42cc7734ae
description: With the Multi-Org feature, you can connect multiple Salesforce orgs to one Slack workspace. Access this feature with a button on the Salesforce for Slack Home Tab or a slash command.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Get Started with Multi-Org Management

With the Multi-Org feature, you can connect multiple Salesforce orgs to one Slack workspace. Access this feature with a button on the Salesforce for Slack Home Tab or a slash command.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23925e59">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23925e59 ">To connect Salesforce for Slack to a Salesforce org:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23925e59 ">Connect Salesforce with Slack</td>

        </tr>
      </tbody>
    </table>

With Multi-org Management, you can connect up to five Salesforce orgs, manage all org connections and view existing connections.

Users can:

- Connect and disconnect your Salesforce user
- Set the selected connection as preferred
- View the selected preferred Salesforce org

Salesforce admins or designated managing users also can:

- Disconnect a connection
- Select a default connection
- View the selected default connection

The Preferred and Default labels determine which Salesforce org handles slash commands or shortcuts.

- Preferred: Preferred takes highest precedence. The user sets their Preferred org. Slash commands or shortcuts use the Preferred org.
- Default: The Salesforce Admin sets the default. If there’s no Preferred org, the Default org is used.

#### See Also

- [Data Sharing with Slack Multi-Org Management (Release Update)](https://help.salesforce.com/s/articleView?id=slack.digital_hq_slack_apps_rns_multiorg.htm&type=5&language=en_US)
- [Connect a New Salesforce Org to Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_multiorg_connect_org.htm&release=264.0.0&type=5 "With Salesforce for Slack, users can connect multiple Salesforce orgs to Slack.")
- [Manage Existing Connections to Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_multiorg_manage_connect.htm&release=264.0.0&type=5 "Learn how to manage multiple Salesforce orgs connected to your Slack workspace by using a slash command or button in the app Home tab.")