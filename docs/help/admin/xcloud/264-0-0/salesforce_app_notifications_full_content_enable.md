---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89a51e0a7ec2ba56693167606aa6f0d06eac280fe28a3e55a8918cdb2ddb6561
title: Disable Full Content Push Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_notifications_full_content_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be0e167da694498ba4fe3ccf3f9241913eb5d871b5908eac159a7dbfa131fba
description: The content of mobile push notifications can be displayed outside of the Salesforce mobile app, such as on a mobile device’s lock screen. Full content push notifications are enabled by default for the Salesforce mobile app, but you can choose to display minimal content instead.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Disable Full Content Push Notifications

The content of mobile push notifications can be displayed outside of the Salesforce mobile app, such as on a mobile device’s lock screen. Full content push notifications are enabled by default for the Salesforce mobile app, but you can choose to display minimal content instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15862e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15862e88 ">To view notifications settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15862e88 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15862e88 ">To modify notifications settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15862e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When full content push notifications are disabled, custom notification types display the notification title only. Standard notification types use generic messages.

For example, a default full content notification reads “Allison Wheeler mentioned you: @John Smith, heads-up! New sales strategy for Acme account.” However, when you disable full content push notifications, the equivalent push notification reads “Allison Wheeler mentioned you.”

You can disable full content push notifications for each of your external client apps.

1. From Setup, enter External Client Apps in the Quick Find box, then select **External Client Apps Manager**.
2. Locate the desired app, then select **Edit** from the dropdown menu.
3. Deselect **Display full content push notifications**.
4. Save your change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note Some apps don't support displaying full content push notifications, including Salesforce Chatter and Field Service. If your org was created before Summer '18, these apps keep their last known push notification settings. To change push notification settings in the future, file a case with Salesforce Support.