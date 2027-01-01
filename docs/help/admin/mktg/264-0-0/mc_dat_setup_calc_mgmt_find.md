---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2e9b351a587e89ac403f0dfcc4c8aba0a8946c4f5e6e6da4e2090b9df045bad
title: Find and Replace Calculated Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_setup_calc_mgmt_find.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_find.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 062ecaaace0a73685ecd0aa6f92a60d05b0c9d1216fe2d973a6a9afd31d782f0
description: You can use the find and replace function to search for a specific dimension, edit and replace the edited dimension across your entire business unit. You can do this without searching for the location of the calculated dimension, which is especially useful when creating a calculated dimension that is meant to replace an existing dimension.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Find and Replace Calculated Dimensions

You can use the find and replace function to search for a specific dimension, edit and replace the edited dimension across your entire business unit. You can do this without searching for the location of the calculated dimension, which is especially useful when creating a calculated dimension that is meant to replace an existing dimension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54063e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54063e54 ">To Find and Replace a Calculated Dimension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54063e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

1. From Analytics Builder, select **Intelligence \[Datorama\] Reports**.
2. Select the **Setup** tab.
3. Expand **Calculated Dimensions**.
4. Select a calculated dimension from the table.
5. Click the **Find and Replace** icon.
    
    ![Find and replace a calculated dimention from setup tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_dat_find.png)
    
    In the Find & Replace window (3), you can see where the selected calculated dimension is used across your business unit. For example, widgets, reports, or pivot tables.
    
    ![Select and replace calculated dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_dat_replace.png)
    
    Toggle on the **Replace** feature (4). From the dropdown, select the dimension that you want to replace the current calculated dimension with (5).
    
    You can uncheck any location that you don’t want to replace. For example uncheck a specific widget or report (6).
6. Click **Replace**.