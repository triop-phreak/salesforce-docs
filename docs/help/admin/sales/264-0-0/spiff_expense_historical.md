---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe5320cd63395cf8b4992ed04b54650de3117eace23c28822c35e0d29810a6ed
title: Set Up a Historical Commission Expense Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_expense_historical.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_expense_historical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6082096b28a6ba32ecb1ea3557d87274c3cd0e580a95ab0a68405c4857592d6
description: If your company has historical sales data from a system outside of Salesforce Spiff, you can include that data in a commission expense report.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up a Historical Commission Expense Report

If your company has historical sales data from a system outside of Salesforce Spiff, you can include that data in a commission expense report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56843e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56843e76 ">To set up a historical commission expense report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56843e76 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Data Sources: Edit</li>

                <li>Expense Portfolios: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Upload the historical commission data into Spiff and include these required fields.
    
    - Deal ID
    - Amount
    - Capitalization start date
    - Amortization start date
    - Amortization end date
    
    See [Imported Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import.htm&release=264.0.0&type=5 "You can manually import data into Salesforce Spiff, in addition to data synced from external sources, such as Salesforce. You can view your imported data in Data Sources and Designer.").
2. Create a data filter for your imported data.
    
    See [Create a Data Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_create.htm&release=264.0.0&type=5 "Create data filters in Salesforce Spiff without writing any code.").
3. Create a payout rule where the commission amount references the amount field on the datasheet.
    
    Add the rule to a hidden plan or to a ghost rule for an admin. Give the rule and plan names that clearly identify historical data. See [Hidden Plans in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_plans_hidden.htm&release=264.0.0&type=5 "In Salesforce Spiff, create plans that are visible only to certain users so that you can generate reports, experiment with new rules, perform mid-year changes, or prepare plans in advance."), [Create a Payout Rule](https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule_create.htm&release=264.0.0&type=5 "From Salesforce Spiff Designer, create a payout rule for a commission plan."), and [Considerations for Ghost Rules](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_ghost.htm&release=264.0.0&type=5 "Ghost rules are payout rules where the output doesn’t contribute to a rep's total commission amount for a statement period. Ghost rules are helpful in situations where you want to start building or testing rules for the next quarter or year, or when you want to perform mid-year plan changes.").
4. Create a historical expense portfolio.
    
    See [Set Up a Commission Expense Report in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_expense_create.htm&release=264.0.0&type=5 "To create a commission expense report, set up general ledger accounts, establish fringe benefit rules, and create a commission expense portfolio.").
    
    - For the value to capitalize, reference the payout rule you created. Leave the amount field blank for the obligation commission amount that Spiff calculated. You can add logic that changes the amount to expense.
    - Include the capitalization date, amortization start date, and amortization end date.
    
    The effective dates in the portfolio don't have to match the capitalization and amortization dates. If the effective dates are January 1, 2025 through January 31, 2025 and the capitalization date is January 2023, the portfolio capitalizes on the specified date and amortization begins on the specified date.