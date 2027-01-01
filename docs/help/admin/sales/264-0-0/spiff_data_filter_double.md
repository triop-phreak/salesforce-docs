---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ea6220fb1cf33cdea2c5b6d86168c05db762f5ef73279115caea927f2f583e
title: Create a Double Filter in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_double.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_double.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 662dffd4dba032fcea4372e6d671236878a79510e695121060a1ea02167cf11d
description: When you’re creating a data filter, there are limitations on how much you can manipulate the data. In these cases, use double filtering. For example, calculated fields aren’t supported in filters, but you can still use a calculated field in a filter by combining the filter() function, a summary calculation, and the contains() function.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Double Filter in Salesforce Spiff

When you’re creating a data filter, there are limitations on how much you can manipulate the data. In these cases, use double filtering. For example, calculated fields aren’t supported in filters, but you can still use a calculated field in a filter by combining the `filter()` function, a summary calculation, and the `contains()` function.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29049e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29049e83 ">To create a double filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29049e83 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

In this example, you want to support reps for multi-year deals by paying a secondary commission one year from the close date.

1. Create a filter, ClosedWonByRepMultiYear, that returns all Closed Won deals longer than 12 months and the reps to pay.
    
    This filter returns opportunities with close dates from multiple periods.
    
    ```
    ClosedWon AND ByRep AND Contract_Length_Months > 12
    ```
2. Create a calculated field and summary calculation to return opportunities with a close date of one year ago.
    1. Create a calculated field, CloseDatePlusOneYear, on Opportunities that returns the date 12 months from the close date.
        
        ```
        =months_ago(CloseDate, -12)
        ```
    2. Create a summary calculation, MultiYear1YearLater, that references the calculated field in a `filter()` function.
        
        ```
        =filter(ClosedWonByRepMultiYear, date_between?(CloseDatePlusOneYear, BeginningOfPeriod, EndOfPeriod))
        ```
3. Create a summary calculation, MultiYear1YearLaterIDs, that uses the `transform_list()` function to transform the returned opportunities into a list of opportunity IDs.
    
    ```
    =transform_list(MultiYear1YearLater, Id)
    ```
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)
    
    Tip Turn off trace for this calculation.
4. Create another filter, ClosedWonByRepOneYearLater, that uses the `contains()` function to return only opportunities with IDs that match opportunities returned by the MultiYear1YearLaterIDs summary calculation.
    
    ```
    =contains(MultiYear1YearLaterIDs, Id)
    ```
5. Add this filter to a payout rule.

Use double filters in the same way you use standard data filters.

#### See Also

- [Payout Rules](https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule.htm&release=264.0.0&type=5 "In Salesforce Spiff, payout rules are formulas, calculations, and tables that make your plans run. Payout rules appear on commission plans.")