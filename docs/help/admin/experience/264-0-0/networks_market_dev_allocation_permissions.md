---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fe0114245802c3d4cb1be8c7db7037042ef22e06bb43892e63aea26318a507b
title: Grant Channel Account Managers Access to Partner Fund Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_allocation_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_allocation_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a157b6f6c349346a76e52207fe0a09a18bcd8624967eb43bead8c257c11c2468
description: Create a permission set to grant channel account manager permissions on Partner Fund Allocations.
products:
  - Experiences
release: "264"
---
# Grant Channel Account Managers Access to Partner Fund Allocations

Create a permission set to grant channel account manager permissions on Partner Fund Allocations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119771e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119771e70 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119771e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119771e70 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119771e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

If you have a Partner License and have enabled Experience Cloud sites, Market Development Fund objects are available in your org.

Create a permission set that gives the channel account managers Create, Read, and Update permissions on Partner Fund Allocations.

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter your permission set information.
4. Select the channel account manager profile for the type of user that this permission set is assigned to