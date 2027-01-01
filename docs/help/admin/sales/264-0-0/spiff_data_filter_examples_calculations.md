---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f47ea20fdc0edc595a44f2fdf323b326668f3015bece5c9c09bd1bf971d8bcd3
title: Examples of Data Filters That Use Worksheet Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_examples_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_examples_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468b109f81c9b0b12916c1e2955d2811aff452b3d48c1df8514a2cc6d4abbfd1
description: With worksheet calculations in Salesforce Spiff data filters, dynamically update filtered data so you analyze, display, and interpret filters more efficiently.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Examples of Data Filters That Use Worksheet Calculations

With worksheet calculations in Salesforce Spiff data filters, dynamically update filtered data so you analyze, display, and interpret filters more efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Create a data filter with a worksheet calculation when both of these conditions are satisfied.

- You have a summary calculation that isn't tied directly to a connector field.
- Your data includes a Boolean field that's true for all rows, such as IsClosed, or a string field with a limited number of values, such as region or product names.

## Example 1: Reps Aren't Paid on Upsells

In this example, there’s a mix of reps on the same plan where some reps are paid for upsell rows, but other reps aren't paid. A plan\_assignment toggle indicates which reps get paid for upsells, but there's no direct connection to a connector field without performining some additional logic in a double filter.

Instead, create a worksheet calculation, IsUpsellCommissionable, that indicates whether the rep is paid on upsell rows.

```
=plan_assignment.UpsellCommissionable
```

![Worksheet showing a plan\_assignment calculation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_calculation_plan_assignment.png)

Create a data filter that compares the worksheet calculation output to fields that must always be true. Because the IsClosed field for every rep in this example must be `true`, use a summary calculation to compare those fields.

```
ByRep AND ClosedWon AND Worksheet1!IsUpsellCommissionable = IsClosed
```

![Data filter showing a summary calculation that includes upsells](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_calculation_upsell.png)

The summary calculation doesn’t take the place of the actual ClosedWon filter. For example, if you don’t want to pay the rep on upsells, IsUpsellCommissionable calculation returns `false` and matches rows where the IsClosed field is `false`. To get the right result, the ClosedWon filter must be separate from the IsUpsellCommissionable calculation.

## Example 2: Reps in Different Groups Receive Commission on Different Products

In this example, reps belong to Group 1 or Group 2. Reps in each group receive commission on a different set of products.

Create a worksheet calculation, CommissionableProductList, that returns an array of the products that apply to each group. The default value is an empty array. Capture trace is turned off.

```
=ifs(RoleGroup = "Group 1",["Stuff", "Things", "Items"], RoleGroup = "Group 2",["Extra", "Other"], true, [])
```

![Worksheet showing a product array](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_product_array.png)

Create a data filter, ByItem, that uses the `contains()` function to compare strings from the worksheet calculation.

```
contains(Worksheet1!CommissionableProductList, Product__c)
```

![Data filter showing the product list calculation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_product_by_item.png)

This solution dynamically returns the correct product rows in a single data filter, without using a double filter.

#### See Also

- [Create a Double Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_double.htm&release=264.0.0&type=5 "When you’re creating a data filter, there are limitations on how much you can manipulate the data. In these cases, use double filtering. For example, calculated fields aren’t supported in filters, but you can still use a calculated field in a filter by combining the filter() function, a summary calculation, and the contains() function.")