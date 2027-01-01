---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26de4b45cbda21bd3465ccb04e0e39803a8eb659e8cea3fb6917807f3d6719c8
title: filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9444ce10e3c67ecbcf99b87fb0c1874c83683e9d1918d117960bed12b6bf3ba3
description: Further filters records in a Salesforce Spiff data filter, list, or relationship and returns a list of records that match a specified condition. This function helps refine an existing data filter.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# filter

Further filters records in a Salesforce Spiff data filter, list, or relationship and returns a list of records that match a specified condition. This function helps refine an existing data filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
filter(scope_or_list, condition)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| scope\_or\_list | Required | The data filter, list that another function returns, or relationship that you want to further filter. |
| condition | Required | An expression that specifies the condition that you want to filter records for. |

## Example with Data Filter

We recommend that use the `filter()` function to further refine data from a standard data filter. For example, the default ClosedInPeriod data filter specifies these conditions.

```
ByRep AND InPeriod AND ClosedWon
```

You can modify this default filter to include only deals where ARR exceeds $10,000.

```
ByRep AND InPeriod AND ClosedWon AND ARR > 10000
```

![Example of a default data filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_function_ref_filter.png)

Modifying a data filter helps you see more of the filtered data at once.

You can apply the same condition with the `filter()` function.

```
=filter(ClosedInPeriod, ARR > 10000)
```

However, this function returns a list, which is a single item and Spiff can't show a deal-by-deal breakdown of the list in the data view of your rule. Combine this function with other functions such as `choose()`, `single()`, and `transform_list()` to return specific list items.

## Example with Relationship

Use the `filter()` function with one-to-many relationships where multiple related records are returned. For example, commission rules depend on specific line items related to an opportunity. The `filter()` function can filter the OppToOppProduct relationship to return multiple line items from the Opportunity Product object. Filter the line items so you return only the items where the value of the ARR\_\_c field isn't null and greater than $1,000.

```
=filter(OppToOppProduct, ARR__c != null AND ARR__c > 1000)
```

To return only the ARR\_\_c field from the filter, enclose the formula with the `transform_list()` function.

```
=transform_list(filter(OppToOppProduct, ARR__c != null AND ARR__c > 1000), ARR__c)
```

#### See Also

- [Data Filters in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter.htm&release=264.0.0&type=5 "Data filters are fundamental tools for creating specific payout rules that define the conditions when commissions are paid on a line-by-line basis. To ensure efficient and accurate commission tracking, carefully evaluate dates, recipients, and amounts in your data filters.")