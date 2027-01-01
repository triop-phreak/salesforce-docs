---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb0b871100407bedecd4b21d79bfd8940fe37662f2bc2b8cd038527772b08c3a
title: Create a Scheduled Reminders Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scheduled_reminders_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scheduled_reminders_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7abe60d3d8d6d858c861373159b77181780cad353edef777d393d952456ca0ca
description: Create and manage scheduled reminders by creating a permission set with the related system permissions and object access.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Scheduled Reminders Permission Set

Create and manage scheduled reminders by creating a permission set with the related system permissions and object access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Industries Scheduled Reminders license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9830e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9830e67 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9830e67 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. To create a permission set, click **New**.
3. Enter the label, API name, and description for the permission set.
4. Save your changes.
5. Click **System Permissions**, and then click **Edit**.
6. Select the permission **Manage Scheduled Reminders**.
7. Click **Object Settings**, and then set the Read, Create, Edit, Delete, View All Records, and Modify All Records permissions for these objects.
    - Reminder Definition Channels
    - Reminder Definitions
8. Save your changes.

You can now assign this permission set to a user who uses scheduled reminders.