---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0d60a69ba5f6f138911260a177a2c2057cf9c83c107e08472c891638996554a
title: Create a Custom Metric for the Aggregated Value Needed to Reach the Next Accelerator Tier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_design_metrics_custom_accelerator.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_metrics_custom_accelerator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3942d1aee75d2089abc5ef78f8a77c570eb8018c1ef3f7c7be5010c238754af
description: Boost motivation by showing reps how close they are to the next accelerator level. Create a custom metric that displays this information on their statements.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Custom Metric for the Aggregated Value Needed to Reach the Next Accelerator Tier

Boost motivation by showing reps how close they are to the next accelerator level. Create a custom metric that displays this information on their statements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84732e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84732e78 ">To create a custom metric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84732e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Designer Configuration: Manage</li>

                <li>Designer Range Tables: Manage</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In your range table, add a column named BottomOfNextTier that calculates accelerators.
    
    You can also build a new range table specifically for this purpose.
    
    ![Accelerator table for new custom metric](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_design_arr_custom_metric.png)
2. Create a worksheet calculation named ARRToNextTier and add this formula, where `AttainmentPercent` is a worksheet calculation for the sum total or aggregation of all ARR or QuotaAmount.
    
    ```
    (tier_payout(AttainmentPercent, YourTableName, false, "BottomOfNextTier") - AttainmentPercent) * QuotaAmount
    ```
3. To avoid an error when the rep has maxed out their tiers, wrap part of the formula with an `if` function that returns `0` instead of a negative ARR value.
4. In the rep's statement, add the new custom metric.