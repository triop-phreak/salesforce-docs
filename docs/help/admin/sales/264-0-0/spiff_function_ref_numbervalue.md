---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e81fb952c6f8dc4ef9766d8d6ed8950072cba9d60519bbff5ecf9ed0c7ff7fd
title: numbervalue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_numbervalue.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_numbervalue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dfcbab68976d28e25e152b80cc3b585ec10c6799c1742bfb1b626604403b5b1
description: Converts a text string or currency value into an integer or decimal in Salesforce Spiff.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# numbervalue

Converts a text string or currency value into an integer or decimal in Salesforce Spiff.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
numbervalue(value)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| value | Required | The text string or currency value to convert. You can also specify the name of a field with these data types, such as ARR\_\_c, which is a Currency data type. |

## Example

Convert $100 in currency to a decimal, which returns `100`.

```
=numbervalue($100.00)
```

Convert the currency value of the ARR\_\_c field.

```
=numbervalue(ARR__c)
```