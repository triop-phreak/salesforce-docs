---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0632a05d10beed4d6d8f4b16f4fc0983d982640a29a0dc350a54db44d8dae6c
title: exp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_function_ref_exp.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_function_ref_exp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb4338ce251036b696f6b9a005b4404ad8ea3d7709c267a28b5ca0633854c638
description: Returns the value of the mathematical constant e, the base of the natural logarithm, raised to the power of a specified number for use in Salesforce Spiff. The value of e is approximately 2.72.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# exp

Returns the value of the mathematical constant `e`, the base of the natural logarithm, raised to the power of a specified number for use in Salesforce Spiff. The value of `e` is approximately 2.72.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Syntax

```
exp(number)
```

## Arguments

  
| Argument | Required? | Description |
| --- | --- | --- |
| number | Required | Any number or number field value. This argument doesn't support numbers formatted as currency. |

## Example

Return the value of the constant `e` raised to the power of 5, which results in approximately 148.41.

```
=exp(5)
```