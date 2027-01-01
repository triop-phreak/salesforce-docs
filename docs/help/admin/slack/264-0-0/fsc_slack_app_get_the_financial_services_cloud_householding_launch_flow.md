---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0a0527a3fbcbe915eb9ce663580e4557196a8f2c7d946dca0e891286f23ac90
title: Launch the Flow to Create a Slack Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_get_the_financial_services_cloud_householding_launch_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_get_the_financial_services_cloud_householding_launch_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3833b1d28071993a299b654a4158ca0513cbcf306cae6b2893741c2c17ab6264
description: After your Slack admin adds the Financial Services Cloud Slack app to a workspace, members from that workspace can start to create Slack channels for an account - household record. Members can streamline collaboration with other channel users and view household members and financial accounts that are related to the Household, all without leaving Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Launch the Flow to Create a Slack Channel

After your Slack admin adds the Financial Services Cloud Slack app to a workspace, members from that workspace can start to create Slack channels for an account - household record. Members can streamline collaboration with other channel users and view household members and financial accounts that are related to the Household, all without leaving Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5022e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5022e43 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5022e43 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5022e43 ">To run a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5022e43 ">Run Flows</td>
          </tr>
        </tbody>
      </table>

To create Slack channels, you need Read and Create permissions on Swarms. If you don’t have the necessary permissions, contact your Salesforce admin.

1. In Salesforce, on the account record page, click the quick action that you added to the Account page layout.
    
    ![Create slack channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_flow_click_button.PNG)
2. When prompted, enter a name for the Slack Channel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note The channel name must be unique, can contain only lowercase letters, numbers, hyphens, and underscores, and must be 80 characters or fewer.
    
    ![Create slack channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_flow_create_channel.PNG)
3. Click **Next** and then click **Finish**.
    
    By default, the account - household record owner is added to the Slack channel automatically. Switch to the Slack app and you can see that a channel is created for that account - household record. To collaborate with other users on that account - household record, add users to the Slack channel.