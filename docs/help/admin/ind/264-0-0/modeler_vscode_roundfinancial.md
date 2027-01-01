---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db476620cc0396ea9883810d03d116f60caeb1c2634c84f9b03af047a26292da
title: roundFinancial(value, precision)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_roundfinancial.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundfinancial.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b4e2a6b455fc4c032c35a56e92304452856632edc229807cc14575fc06d3e84
description: This function returns a value that’s rounded financially to the specified number of digits in the precision parameter.
products:
  - Consumer Goods
release: "264"
---
# roundFinancial(value, precision)

This function returns a value that’s rounded financially to the specified number of digits in the precision parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- precision: Number of digits to round to an integer.

## Returns

- value: Decimal value that’s rounded financially to the specified number of digits.

## Example

## Sample Usage

Utils.roundFinancial(2.11,0)

Utils.roundFinancial(-1.91,1)

## Example Results of roundFinancial(value, precision)

  
| Value | Precision | Result |
| --- | --- | --- |
| \-1.91 | 0 | \-2 |
| \-1.91 | 1 | \-1.9 |
| \-1.91 | 2 | \-1.91 |
| 1.91 | 0 | 2 |
| 1.91 | 1 | 1.9 |
| 1.91 | 2 | 1.91 |
| 7.86 | 0 | 8 |
| 7.86 | 1 | 7.9 |
| 7.86 | 2 | 7.86 |
| 4.99 | 0 | 5 |
| 4.99 | 1 | 5 |
| 4.99 | 2 | 4.99 |
| 12.344 | 0 | 12 |
| 12.344 | 1 | 12.3 |
| 12.344 | 2 | 12.34 |
| 16.367 | 0 | 16 |
| 16.367 | 1 | 16.4 |
| 16.367 | 2 | 16.37 |