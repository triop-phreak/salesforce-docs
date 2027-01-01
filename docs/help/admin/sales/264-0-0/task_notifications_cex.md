---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e52e4eed2d0cdf6441a6e9b38771486a6860e04e13c4882a80bb185fdbaef9
title: Disable Task Notifications in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/task_notifications_cex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.task_notifications_cex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44a40e161e7feead264b828954faef28c0b4246836e4a382118b586ce79fcd2c
description: Depending on your Salesforce settings, you may be able to control whether you receive a notification when someone creates or assigns you a task.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Disable Task Notifications in Salesforce Classic

Depending on your Salesforce settings, you may be able to control whether you receive a notification when someone creates or assigns you a task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130888e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130888e65 ">To create tasks</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130888e65 ">Edit Tasks</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note the Salesforce mobile app has separate settings for the task assignment notifications that you receive via your mobile device.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note When you create a task in Lightning Experience, it doesn’t display an option to send an email when you assign a task. However, there’s a personal setting to receive an email when someone assigns you a task. Depending on how your admin has set up your Salesforce org, you can receive emails for tasks that you assign to yourself or create with a status of Completed.

1. From your personal settings, enter Activity Reminders in the Quick Find box, then select **Activity Reminders**.
2. Deselect **Email me when someone assigns me a task**.