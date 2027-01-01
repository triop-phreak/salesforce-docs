---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 844d28f5f9f72b7839c7cdd7b7d33a65ecfb268cee91eee8751f2b0a2dd80055
title: Create a Marginal Payout Rule for an Accelerator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_accelerator_marginal_payout.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_accelerator_marginal_payout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd557caba95c44cb4cf4f26c7c6d67fa1dd48a19e755af23e4749156960886fb
description: Create a simple line-by-line marginal payout rule based on a range table in Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Marginal Payout Rule for an Accelerator

Create a simple line-by-line marginal payout rule based on a range table in Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98796e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98796e77 ">To create a marginal payout rule for an accelerator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98796e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Designer Configuration: Manage</li>

                <li>Designer Range Tables: Manage</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Plans, create a folder for the marginal payout rule.
    
    We recommend that you save all the items related to this rule in a convenient, shared location.
2. Create the range table according to your commission payout scenario.
3. Create a data filter that determines which deals the calculation applies to, or use a prebuilt data filter, such as ClosedInPeriod.
    
    See [Create a Data Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_create.htm&release=264.0.0&type=5 "Create data filters in Salesforce Spiff without writing any code.").
4. Create a datasheet in the same rule folder as the range table, specify an object and select the data filter you created, and add required fields.
    
    See [Create a Datasheet in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_datasheets_create.htm&release=264.0.0&type=5 "Analyze your data in new ways when you create and apply calculations to a specific set of filtered data.").
5. In the datasheet, add a calculated field that uses the `mpercent()` function to return the commission rate.
    
    See [mpercent](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_mpercent.htm&release=264.0.0&type=5 "Returns the commission rate for a deal in Salesforce Spiff, based on a range table and the rep's current attainment. To return a commission total amount instead, use the mamount() function.").
6. In the datasheet, add columns for the accumulated ARR and the ARR amount before the deal closed, and turn on **Accumulated** in the right panel.
    
    See [Turn on an Accumulated Variable in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_accumulated_variable_enable.htm&release=264.0.0&type=5 "Analyze sales data and identify trends and patterns with accumulated variables.").
7. Optionally, create an accumulated variable for the `mpercent()` function's initial\_value argument.
8. In the datasheet, add a Commission column that multiplies the calculated rate by the ARR.
9. Add a payout rule to a plan. Name the rule and select the field for the commission amount.
10. Calculate the statement.