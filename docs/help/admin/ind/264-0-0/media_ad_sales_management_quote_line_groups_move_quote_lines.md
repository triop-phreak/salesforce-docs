---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b2e150533046c85e3e8ec552f81d232bf03e169ee8746bf496a1a0277a9c4e5
title: Move Quote Lines to Another Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_quote_line_groups_move_quote_lines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_quote_line_groups_move_quote_lines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91dcc4d6fa74d86c4b15301c94535a9c815264cd971451dd977dd707d3f29c43
description: Move individual line items or bundles between groups to organize a media plan. You can move only individual lines or complete bundles between groups. You can't move a child line item independently.
products:
  - Media
release: "264"
---
# Move Quote Lines to Another Group

Move individual line items or bundles between groups to organize a media plan. You can move only individual lines or complete bundles between groups. You can't move a child line item independently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60885e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60885e58 ">To move quote lines to another group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60885e58 ">
              <p style="margin-bottom:0;">Media Cloud Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the media plan summary grid, select the individual line items or parent bundle lines that you want to move.
2. From **Manage Group**, select **Move Selected Lines**.
3. Select the destination group and click **Move**.

The selected lines move to the destination group. When you move a parent bundle, its child lines move with it. The source and destination line counts and subtotals update accordingly.