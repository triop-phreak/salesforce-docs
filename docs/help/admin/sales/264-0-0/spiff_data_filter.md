---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 723241b5cc90eebd4db9d656badc6141b54ecaccd12759ee6bf1bbf8b753f7f3
title: Data Filters in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d930b27029ac5cea8fb959941cb8e7b3d996417af542dba06bd1651e60c31456
description: Data filters are fundamental tools for creating specific payout rules that define the conditions when commissions are paid on a line-by-line basis. To ensure efficient and accurate commission tracking, carefully evaluate dates, recipients, and amounts in your data filters.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Data Filters in Salesforce Spiff

Data filters are fundamental tools for creating specific payout rules that define the conditions when commissions are paid on a line-by-line basis. To ensure efficient and accurate commission tracking, carefully evaluate dates, recipients, and amounts in your data filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

When you filter a specific object, you can create a payout rule that pays a commission for every record in the filter, called a line-by-line rule. Every line-by-line payout rule requires three components.

- The date to pay the commission
- The person or entity to pay
- The amount to pay

If these components are spread across different objects, prioritize them in order of when, who, and how much to pay. For example, start with the object that contains the CloseDate field and build relationships to pull in the deal owner and the dollar amount fields from other objects. With this approach, you’re working with records in a given period.

Here are a few other details to consider.

- If the object has thousands of records for a single rep in a period, consider switching your commission to an object that can aggregate this data.
- Consider which details you want to show to your reps.
- Consider which details you want to include in reports.
- Use clear, descriptive names for your data filters. Good names make understanding, reading, and debugging your logic easier.
    - Use names that make sense within the context of your commission plans.
    - Choose names that are descriptive and unambiguous.
    - Make meaningful distinctions between names.
    - Use searchable names.

In Designer, access data filters under Data on the Filters tab. The left panel shows the names of any objects that you've uploaded manually or from a CRM. If you have objects with no associated data, you can select the option to hide that object by hovering over it.

To view a list of filters already created for an object, select the object. The Opportunities object provides some prebuilt data filters. Update the syntax in these filters for your fields, or create new data filters from scratch.

![Data filters in Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_filter_view.png)

To create folders to group filters by category or plan, hover over an object name (1) and click the three dots. Organize filters in folders with drag and drop.

Selecting a filter (2) shows the filtered data and opens the Filter details panel on the right (3). To view dependencies, click the Dependents/Precedents icon (4).

To validate the results of a filter for different statement periods, plans, and users, use the context selector (5).

- **[Create a Data Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_create.htm&release=264.0.0&type=5)**  
    Create data filters in Salesforce Spiff without writing any code.
- **[Create a Double Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_double.htm&release=264.0.0&type=5)**  
    When you’re creating a data filter, there are limitations on how much you can manipulate the data. In these cases, use double filtering. For example, calculated fields aren’t supported in filters, but you can still use a calculated field in a filter by combining the `filter()` function, a summary calculation, and the `contains()` function.
- **[Data Filter Examples in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_examples.htm&release=264.0.0&type=5)**  
    The possibilities for data filters in Salesforce Spiff are extensive, depending on the complexity and depth of your data. For best performance, get as specific as possible with a filter before you add a calculation. Simple Guided or Nested Guided mode can help you easily create simple, useful filters. With Nested Guided mode, combine prebuilt data filters together using AND or OR operators.
- **[Returning the First or Last Date from a Data Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_date.htm&release=264.0.0&type=5)**  
    Returning the first or last date in a period is helpful when filtering data in Salesforce Spiff. For example, maybe you want to know the date of the first deal closed in a period or the last deal in the quarter.
- **[Examples of Data Filters That Use Worksheet Calculations](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_examples_calculations.htm&release=264.0.0&type=5)**  
    With worksheet calculations in Salesforce Spiff data filters, dynamically update filtered data so you analyze, display, and interpret filters more efficiently.
- **[Calculated Fields in Salesforce Spiff Data Filters](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_calculated_fields.htm&release=264.0.0&type=5)**  
    To use calculated fields in Salesforce Spiff data filters, the calculated field must be on the same object as the filter.
- **[Accumulator Errors in Salesforce Spiff Data Filters](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_errors.htm&release=264.0.0&type=5)**  
    Accumulation starts with the data filter that a payout rule is based on and the data filter that the accumulator is using. When the accumulated value is referenced in the rule, Salesforce Spiff looks up the record’s accumulated value. An accumulator error occurs when the rule has a record that isn’t in the accumulated filter.
- **[Export Data Filter Results in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_export.htm&release=264.0.0&type=5)**  
    Download the results of a data filter in .csv format from the Data Filter results in Salesforce Spiff.
- **[Rollup Filters in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_rollup.htm&release=264.0.0&type=5)**  
    Give credit for closed deals to users who don't own the deal in Salesforce Spiff. For example, let managers receive credit for the deals closed by their team members. Or, a user on one team gets credit deals closed by another team. In Spiff, implement a rollup with a guided rollup, plan assignment custom field, or team function.

#### See Also

- [Line-By-Line Rule Examples](https://help.salesforce.com/s/articleView?id=sales.spiff_rules_line_by_line.htm&release=264.0.0&type=5 "Payout rules let you create calculations that determine how your reps earn a commission. Line-by-line rules calculate a commission amount by applying a calculation to each item in a data filter such as a deal or an opportunity. Calculation output from each item is summed to get the total for the rule.")