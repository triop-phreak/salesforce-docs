---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad8a8f989ef0f6fd6c78e5468ac86811b1b4c5810f00f957015e6405ad913caa
title: Launch the Flow to a Create Slack Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_launch_the_flow_to_a_create_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_launch_the_flow_to_a_create_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185a76b52c228ac93e4d19dd6d44d6c8efff3b640bb32b76f1f4bb45be68f559
description: After your Slack admin adds the Financial Services Cloud Slack app to a workspace, members from that workspace can start to create Slack channels for a financial deal record. Members can streamline collaboration with channel users and view past interactions or interaction summaries that are related to the financial deal directly on Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Launch the Flow to a Create Slack Channel

After your Slack admin adds the Financial Services Cloud Slack app to a workspace, members from that workspace can start to create Slack channels for a financial deal record. Members can streamline collaboration with channel users and view past interactions or interaction summaries that are related to the financial deal directly on Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17302e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17302e43 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17302e43 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17302e43 ">To run a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17302e43 ">Run Flows</td>
          </tr>
        </tbody>
      </table>

To create Slack channels, you need Read and Create permissions on Swarms. If you don’t have the necessary permissions, contact your Salesforce admin.

1. In Salesforce, on the financial deal record page, click the quick action that you added to the Financial Deal page layout.
2. When prompted, enter a name for the Slack Channel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note The channel name must be unique, can contain only lowercase letters, numbers, hyphens, and underscores, and must be 80 characters or fewer.
3. Click **Finish**.

By default, the financial deal record owner is added to the Slack channel automatically. Switch to the Slack app and you can see a channel is created for that financial deal record. Add users to the Slack channel to collaborate with them on that financial deal record.