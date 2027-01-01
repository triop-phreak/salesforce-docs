---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f37b447b69e4b4c6d168b1a8e851dc69e93196bf1e81d31fdeeb3e685796f6e2
title: first
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_first.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_first.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e778b79a797c39fc09dc095805480c9e4dacf3e8ece4401c8463adf8525ca99
description: Returns the first item in a sorted list in Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# first

Returns the first item in a sorted list in Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
first(list, sort_expression)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| list | Required | The list to evaluate. Use any function that returns a list or enter a list manually. A list can contain strings, numbers, currencies, records, or objects. Enclose the list in brackets with comma-separated values. |
| sort\_expression | Optional | An expression that specifies how items in the list are sorted. This argument is helpful when you're sorting values in a datasheet field. To sort records in ascending order, specify the name of the field. |

## Considerations

- This function's return value is the first item in the sorted list.
- If the list contains only one record or object, the return value is null.
- If the list contains records or objects, each record or object has multiple fields. Specify the field you want to sort by.
- Combine this function with other functions that return lists, such as `sort()` and `transform_list()`.

## Examples

Sort records in the ClosedInPeriod\_ARRCommission datasheet by the values of the ARR\_\_c field in ascending order, and return the first item.

```
=first(ClosedInPeriod_ARRCommission, ARR__c)
```

Sort the ARR\_\_c values in ascending order, transform the list to return specific values, and then return the first value from the transformed list.

```
=first(transform_list(sort(ClosedInPeriod_ARRCommission, ARR__c, 1), ARR__c))
```

#### See Also

- [sort](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_sort.htm&release=264.0.0&type=5 "Organizes records in a Salesforce Spiff data filter by a date, string value, or number value and returns a list of sorted records.")
- [transform\_list](https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_transform_list.htm&release=264.0.0&type=5 "Applies an expression to each record in a data filter in Salesforce Spiff and returns a new list with the results. For example, identify a specific field from a list of records and return a list of the values for only that field from those records.")