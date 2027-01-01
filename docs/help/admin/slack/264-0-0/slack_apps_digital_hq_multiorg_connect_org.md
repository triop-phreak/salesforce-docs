---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 571e393d69f307870cbb1218e1ef02692b8f83e8d5d4a7f6fa6ed41b50029ea8
title: Connect a New Salesforce Org to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_multiorg_connect_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_multiorg_connect_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad045b8aceaa5eb2d0e92c4860e6252b7cd6b9325b67b791f0028a3b22a27a2
description: With Salesforce for Slack, users can connect multiple Salesforce orgs to Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Connect a New Salesforce Org to Slack

With Salesforce for Slack, users can connect multiple Salesforce orgs to Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7159e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e49 ">To connect Salesforce for Slack to a Salesforce org:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e49 ">Connect Salesforce with Slack</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e49 ">To manage org connections:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e49 ">Manage Slack App Organization Connections for Slack Apps permission</td>
          </tr>
        </tbody>
      </table>

To connect a Salesforce org to Slack, you must be a Slack admin or have the manage org connections permission. Install the Salesforce for Slack app, enable Slack on the Initial Slack Setup page in Salesforce, and then connect.

Connect a Salesforce org to Slack.

1. Click **Connect New Org**.
2. Sign in to the org to connect to Slack.
3. Click **Allow**.
4. To enable Slack to access Salesforce data, select **Agree** and then **Allow**.
5. A confirmation message appears.
6. Open Salesforce for Slack in your Slack workspace.
7. Click the **Home** tab.
8. Click **Manage Orgs**, and the management window appears with an updated list of current connections.

#### See Also

- [Data Sharing with Slack Multi-Org Management (Release Update)](https://help.salesforce.com/s/articleView?id=slack.digital_hq_slack_apps_rns_multiorg.htm&type=5&language=en_US)
- [Manage Existing Connections to Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_multiorg_manage_connect.htm&release=264.0.0&type=5 "Learn how to manage multiple Salesforce orgs connected to your Slack workspace by using a slash command or button in the app Home tab.")