---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e3931c832962720501a70cc03f197f03f9d68810593746fee7329df09dbe81
title: Assign Ungrouped Quote Lines Before an Order Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_quote_line_groups_assign_ungrouped.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_quote_line_groups_assign_ungrouped.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a61a7aa79e170c7072250f7a4081963f1be7351f13f521e7016d00d559856b4b
description: Assign lines from an older media plan to a group before you create an order. Media plans created before enabling quote line groups can contain lines that have no group assignment.
products:
  - Media
release: "264"
---
# Assign Ungrouped Quote Lines Before an Order Creation

Assign lines from an older media plan to a group before you create an order. Media plans created before enabling quote line groups can contain lines that have no group assignment.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If a grouped media plan contains unassigned lines, an Ungrouped section and a warning appear. You can still create orders, and the lines remain in order totals and generated PDFs, but they don't appear in the order grid.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98947e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98947e63 ">To assign ungrouped quote lines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98947e63 ">
              <p style="margin-bottom:0;">Media Cloud Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Ungrouped section, select the lines that you want to assign.
2. From **Manage Group**, select **Move Selected Lines**.
3. Select the destination group and click **Move**.

When every line has a group assignment, the Ungrouped section and informational warning disappear. After the order creation, the order grid shows the grouped lines.