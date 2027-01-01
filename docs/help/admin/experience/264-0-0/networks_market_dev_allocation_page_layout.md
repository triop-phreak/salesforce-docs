---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d0dc81c4a8013a22eebe1a81ffad5738da6f438f1a0771930081d54055ab9b3
title: Customize Page Layouts for Partner Fund Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_allocation_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_allocation_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55948ac606b1b05efb2529cd93db126ef27f55c41ef1df87da2f059a5f45d795
description: Page layouts control field visibility and behavior for different types of users. Channel account managers need to create and update allocations, but the company may not wish to expose some information about allocations to partner users.
products:
  - Experiences
release: "264"
---
# Customize Page Layouts for Partner Fund Allocations

Page layouts control field visibility and behavior for different types of users. Channel account managers need to create and update allocations, but the company may not wish to expose some information about allocations to partner users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111937e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111937e70 ">To create or customize page layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111937e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a marketing fund allocation page layout for the channel account manager.

1. From Setup, enter Allocation in the Quick Find box, then select **Page Layouts** under Partner Fund Allocation.
2. Create a Partner Fund Allocation [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for channel account managers by cloning the primary partner fund allocation layout. Let’s call this **Marketing Fund Allocation - CAM**.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for. Typically, channel managers create and update fund allocations.
4. Save the page layout.