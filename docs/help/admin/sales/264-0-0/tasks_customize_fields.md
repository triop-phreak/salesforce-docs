---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b857bbe527676e74ada54396534bd6570ab26d08dae9714d234a429dca262ae7
title: Customize the Fields that Display on Tasks in the Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tasks_customize_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tasks_customize_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e0c8f627f30bd2b5e7f8fc782aea438ea525ab19b76e2749fde10a128ac1c4
description: To customize the display and order of fields for items in the task list, create and customize the compact layout for tasks.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Customize the Fields that Display on Tasks in the Activity Timeline

To customize the display and order of fields for items in the task list, create and customize the compact layout for tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153010e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e68 ">To customize the fields that display on tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e68 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

Certain fields remain in the task list even if you remove them from a layout, because they contain essential task information, including the subject, status, and due date fields. For example, suppose that you remove the status and due date fields from a compact layout. The task checkbox and the due date still appear on tasks in the list. The remaining fields visible in the list reflect the fields you include in the compact layout.

1. From Setup, at the top of the page, select **Object Manager**.
2. Click **Task**.
3. Click **Compact Layouts**.
4. Click **New**. If you’ve already created a custom compact layout for tasks, select it.
5. If you’re creating a new compact layout, enter a name and label for it.
6. Select the task fields you want to display on the activity timeline.
7. Click **Save**.
8. Click **Compact Layout Assignment**.
9. Click **Edit Assignment**.
10. Select the new or updated layout.
11. Click **Save**.

When you click **Expand All** on the activity timeline, you see the selected task fields.

#### See Also

- [Share Files Via Link](https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&type=5&language=en_US)