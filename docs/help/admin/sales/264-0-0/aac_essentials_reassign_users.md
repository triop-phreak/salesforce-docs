---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b355ab051b0d277fa8f2e274f57c5d650c6f625ddc7060e9936aae153f62fe
title: Reassign Users to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_essentials_reassign_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_essentials_reassign_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbaf7ed7f13cde37c88c22b1bd13da64f7f13085a9bf6cc19292708d4268d096
description: If a user gets an error when trying to connect their email and calendar to Salesforce, remove the Einstein Activity Capture permission for the user, and then assign it again.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Reassign Users to Einstein Activity Capture

If a user gets an error when trying to connect their email and calendar to Salesforce, remove the Einstein Activity Capture permission for the user, and then assign it again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89087e135">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89087e135 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89087e135 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89087e135 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89087e135 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Error encountered when a user tries to connect their email and calendar to Salesforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_reassign_users_error.png)

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click the name of the user who encountered the error.
3. In the Permission Set Assignments related list, delete the Inbox With Einstein Activity Capture permission set.
4. Click **Edit Assignments**.
5. Add the Inbox With Einstein Activity Capture permission set.
6. Save your changes.