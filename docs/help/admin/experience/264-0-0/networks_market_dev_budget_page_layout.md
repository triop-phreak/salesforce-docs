---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0474d8bc30bbc41a602a1ca4f2eb2398e46f9843e86b141797b5ee85ca8f1a
title: Customize Page Layouts for Partner Marketing Budgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_budget_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_budget_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28676d6daf742d716ecf818e3001b500182fe991b30e1d46daf132061ff8fe1e
description: Page layouts control field visibility and behavior for different types of users. Channel account managers must create and update budgets. The company may not want partner users to have access to budgets.
products:
  - Experiences
release: "264"
---
# Customize Page Layouts for Partner Marketing Budgets

Page layouts control field visibility and behavior for different types of users. Channel account managers must create and update budgets. The company may not want partner users to have access to budgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122361e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122361e70 ">To create or customize page layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122361e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a partner marketing budget page layout for the channel account manager (CAM).

1. From Setup, enter Budget in the Quick Find box, then select **Page Layouts** under Partner Marketing Budget.
2. Create a Partner Marketing Budget [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for channel account managers by cloning the primary partner marketing budget layout. Let’s call this **Marketing Budget - CAM**.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for. Typically, channel managers create and update budgets.
4. Save the page layout.