---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdc5c5987fbedec7237f32542c1ead7e210fc7b811e534a6d9e83753861db01a
title: Create a Partner Fund Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28f953351792a486ebaecdf3159acbab5daf87079e2f912e0ef5fdf7bdf8a90
description: Allocate Market Development Funds (MDF) or co-op funds to channel partners from an existing budget. Allocations are associated with budgets and channel partners to track budget usage.
products:
  - Experiences
release: "264"
---
# Create a Partner Fund Allocation

Allocate Market Development Funds (MDF) or co-op funds to channel partners from an existing budget. Allocations are associated with budgets and channel partners to track budget usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80848e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80848e70 ">To create allocations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80848e70 ">Create on allocations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80848e70 ">To update allocations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80848e70 ">Update on allocations</td>

          </tr>
        </tbody>
      </table>

If you have a Partner License and have enabled Experience Cloud sites, Market Development Fund objects are available in your org.

1. From the App Launcher, find and open **Fund Allocation**.
2. Click **New** and enter the name, budget, channel partner, and amount.
3. Save the allocation.

Allocations can be updated. The budget associated with the updated allocation must have the same validation status as the original.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note We’ve created the **Total Approved Allocations** field for you. This formula field is automatically updated.