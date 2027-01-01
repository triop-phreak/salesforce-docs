---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8577947f0e82a13ce8c55daf9335686fc8f3463eafd6482bcab2bc3e49eb7d1
title: Create a Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f937e85a9667135a80d7f56129324f1e8d637a8e26e827f2e1a62a172507142b
description: A queue defines the roles that receive email notifications. Create a queue to send email notifications to territory managers or services resources when the status of a shift is updated.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create a Queue

A queue defines the roles that receive email notifications. Create a queue to send email notifications to territory managers or services resources when the status of a shift is updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d39852e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39852e66 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39852e66 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39852e66 ">To change queues created by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39852e66 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views and Manage
                Users</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Queues, and then click **Queues**.
2. Click **New**.
3. Enter a label for the queue.
4. Add an email for the queue if necessary.
5. Select **Send Emails to Members**.
6. Under Supported Objects, from the Available Objects list, select **Shift**.
7. To move the shift object to the Selected Objects list, click **Add**.
8. Under Queue Members, from the Available Members list, select the user roles to whom you want to assign the queue
9. To move the selected members to the Selected Members list, click **Add**.
    
    For example, select **User: Territory Manager** to notify territory managers of the rejected or approved shifts.
10. Save your changes.