---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f090daf26a6bf63c47b5431a9011692f29985309441ba85930c342f61ac5dc4e
title: name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c6cd7e046208b0638cb4009cd2602e24d1b0231124124e42686d856a206a36
description: Returns the name of a logic reference such as a calculation, data filter, or API name in Salesforce Spiff. The returned name can be different from the item's corresponding display name.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# name

Returns the name of a logic reference such as a calculation, data filter, or API name in Salesforce Spiff. The returned name can be different from the item's corresponding display name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
name(reference)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| reference | Required | The item to identify. |

## Considerations

- If the referenced name changes, this function reflects the updated name.
- In a worksheet, use this function to reference another cell so that you don't have to manually maintain every reference that changes.

## Example

Show the name of a RenewalARRInPeriod calculation in a worksheet cell.

```
=name(RenewalARRInPeriod)
```

![An example of the name function in a worksheet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_function_ref_name.png)