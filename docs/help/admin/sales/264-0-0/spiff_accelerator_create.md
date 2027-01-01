---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a85ff7abc6ade59dc10208dcd1c0e68940a0dbb5420c8e316b730819c85b23e3
title: Create a Range Table for an Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_accelerator_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_accelerator_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fc539b9a7418a17ab69943a92bc173fa2309648319468b6bb934baf0e6dcb8f
description: To implement a commission accelerator in Salesforce Spiff, create a range table and reference the table within an accelerator function.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Range Table for an Accelerator

To implement a commission accelerator in Salesforce Spiff, create a range table and reference the table within an accelerator function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75235e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75235e77 ">To create a range table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75235e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Designer Configuration: View</li>

                <li>Designer Range Tables: Manage</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Instead of creating a table for each subsequent plan year, iterate on an existing table by adding columns. Sometimes, you can use the table for multiple rules or plans, especially if they use the same upper and lower bounds. You can add columns such as Enterprise Rates or MM Rates, and reference the appropriate return column when you create the calculation.

1. In Plans, create a folder for the payout rule.
    
    The folder can stand alone or you can nest the folder under a plan. We recommend that you save all the items related to this rule in a convenient, shared location.
2. Click the three dots next to the rule and select **New Range Table**.
3. Enter a name for the range table.
    
    The name must start with a letter and contain only letters, numbers, and underscores. The name is referenced in the calculations that use the table.
4. In the right panel, change the display name of the table.
    
    The display name appears in the Library panel and can contain spaces and special characters.
5. Fill out the range table according to the rule.
    
    You don’t need to enter commas, currency codes, or currency symbols.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d75235e165-option" id="d75235e169">Lower Bound Column</th><td style="vertical-align:top;" headers="d75235e165-desc d75235e169">For the first tier, leave the lower bound column empty.</td></tr><tr class=""><th style="vertical-align:top;" headers="d75235e165-option" id="d75235e178">Upper Bound Column</th><td style="vertical-align:top;" headers="d75235e165-desc d75235e178">For the final tier, leave the upper bound column empty.</td></tr><tr class=""><th style="vertical-align:top;" headers="d75235e165-option" id="d75235e187">Return Value Column</th><td style="vertical-align:top;" headers="d75235e165-desc d75235e187">Enter the commission rate for the tier.</td></tr></tbody></table>
    
    ![Accelerator table with three tiers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_accelerator_create.png)