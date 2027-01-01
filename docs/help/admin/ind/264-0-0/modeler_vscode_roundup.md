---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f51d6f0d0b9360efb6560a7d5dab8f6801c1f66492c15b24c0853466b0f59a86
title: roundUp(value, precision)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_roundup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4388ef21d5552d22e1e841b320a06befd11f3001a404d34b4004745fa9185612
description: This function returns a value that’s rounded up to the specified number of digits in the precision parameter.
products:
  - Consumer Goods
release: "264"
---
# roundUp(value, precision)

This function returns a value that’s rounded up to the specified number of digits in the precision parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- precision: Number of digits to round to an integer.

## Returns

- value: Decimal value that’s rounded to the specified number of digits.

## Sample Usage

Utils.roundUp(2.11,0)

Utils.roundUp(-1.91,1)

## Example Results of roundUp(value, precision)

  
| Value | Precision | Result |
| --- | --- | --- |
| \-1.91 | 0 | \-1 |
| \-1.91 | 1 | \-1.9 |
| \-1.91 | 2 | \-1.91 |
| 1.91 | 0 | 2 |
| 1.91 | 1 | 2 |
| 1.91 | 2 | 1.91 |
| 7.86 | 0 | 8 |
| 7.86 | 1 | 7.9 |
| 7.86 | 2 | 7.86 |
| 4.99 | 0 | 5 |
| 4.99 | 1 | 5 |
| 4.99 | 2 | 4.99 |
| 12.344 | 0 | 13 |
| 12.344 | 1 | 12.4 |
| 12.344 | 2 | 12.35 |
| 16.367 | 0 | 17 |
| 16.367 | 1 | 16.4 |
| 16.367 | 2 | 16.37 |