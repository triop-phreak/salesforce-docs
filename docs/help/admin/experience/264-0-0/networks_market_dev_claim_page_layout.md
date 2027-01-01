---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2347f8e3e1db9779236773bee39552158b1180e85eca29c02b61e8d61680cdf8
title: Customize Page Layouts for Partner Fund Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_claim_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_claim_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a3324a95eea61e8f58acb880853d56ad649355eaa59dfcf361e6f19d5b7b649
description: Page layouts control field visibility and behavior for different types of users. Partner users submit fund claims and channel account managers approve and reimburse them.
products:
  - Experiences
release: "264"
---
# Customize Page Layouts for Partner Fund Claims

Page layouts control field visibility and behavior for different types of users. Partner users submit fund claims and channel account managers approve and reimburse them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26085e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26085e70 ">To create or customize page layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26085e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create two partner fund claim page layouts: one for the channel account manager (CAM) and one for the partner user.

1. From Setup, enter Claim in the Quick Find box, then select **Page Layouts** under Partner Fund Claim.
2. Create a partner fund claim [page layout](https://help.salesforce.com/articleView?id=customize_layout.htm&language=en_US) for channel account managers by cloning the primary partner fund claim layout. Let’s call this **Marketing Fund Claim- CAM**.
3. Modify the page layout to add, remove, or modify the behavior of fields, action buttons, related lists, and layouts based on who the layout is for. Typically, channel managers approve and update requests.
4. Save the page layout.
5. Create another page layout for the partner users, keeping in mind that they submit fund claims, but don’t approve them.