---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2757762e0b2da507d801512a503d2d97b1cb126b942d249e9ad2a57da84990b
title: Show Action Plan Items in the Printable View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_admin_display_items_in_printable_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_display_items_in_printable_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0a5cfc6bf19eff6add34a042ae5852d8c8dd7a376c049d1407dd435669007da
description: If you want the printable view to show tasks, document checklist items, and files, edit the Action Plan page layout. Then add the Tasks and Document Checklist Items related lists to the page layout.
products:
  - Manufacturing
release: "264"
---
# Show Action Plan Items in the Printable View

If you want the printable view to show tasks, document checklist items, and files, edit the Action Plan page layout. Then add the Tasks and Document Checklist Items related lists to the page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3559e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3559e66 ">To configure Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3559e66 ">
              <p>Action Plans permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data </p>
            </td>

          </tr>
        </tbody>
      </table>

The printable view shows dependent tasks only if their prerequisite tasks are completed.

1. From the object management settings for action plans, go to **Page Layouts** and select a page layout.
2. In the palette, select **Related Lists**.
3. Drag **Tasks**, **Document Checklist Items**, and**Files** to the Related Lists section of the page layout.
4. Edit the fields in the related lists, then save your changes.