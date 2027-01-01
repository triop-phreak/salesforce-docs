---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 561bc98a3b449f2e867da50595672ccee2dc731f1c8b0d8c130c6957d29083c4
title: Create Critical Notifications Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_create_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_create_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d540170320763502abc6f7ad2cfc67d6c3fd51721df832a977d6bd257ab8e25
description: To ensure that you don’t overwhelm your care coordinators with notifications, set up critical notifications channels where they only get specific types of notifications.
products:
  - Health
release: "264"
---
# Create Critical Notifications Channels

To ensure that you don’t overwhelm your care coordinators with notifications, set up critical notifications channels where they only get specific types of notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237763e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237763e60 ">To configure and enable features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237763e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

**Prerequisites:**

- Care Coordination for Slack is enabled in your Salesforce org.
- The Care Coordination for Slack app is installed in your organization’s Slack workspace.
- The user you’re creating a channel for is part of that workspace.
- The user’s Slack user profile is connected to their Salesforce ID.
- The user doesn’t already have a critical notifications channel.

1. From Setup, in the Quick Find box, enter Care Coordination for Slack Settings, and then select **Care Coordination for Slack Settings**.
2. Click **Create Channel**.
3. Select a care coordinator and click **Next**.
4. Enter a name for the channel and click **Next**.
    
    If you previously tried to create a channel for this user and the flow failed, you can’t enter a new name for the channel. The flow bypasses the step where you enter the channel name and tries to add your user to the channel that was originally created for them.
5. Click **Done**.