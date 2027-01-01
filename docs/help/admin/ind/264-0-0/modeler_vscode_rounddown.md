---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d6a7b2df3dff363ff44c668124aff09b31bba193a845eb97f013fc77762a25
title: roundDown(value, precision)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_rounddown.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounddown.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26bbe1053d77b2f28ad14f610bce0c3dc58ba97c8a6b19e02fadc92c8b7eaeb7
description: This function returns a value that’s rounded down to the specified number of digits in the precision parameter.
products:
  - Consumer Goods
release: "264"
---
# roundDown(value, precision)

This function returns a value that’s rounded down to the specified number of digits in the precision parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- precision: Number of digits to round to an integer.

## Returns

- value: Decimal value rounded down to the specified number of digits.

## Sample Usage

Utils.roundDown(2.11,0)

Utils.roundDown(-1.91,1)

## Example Results of roundDown(value, precision)

  
| Value | Precision | Result |
| --- | --- | --- |
| \-1.91 | 0 | \-2 |
| \-1.91 | 1 | \-2 |
| \-1.91 | 2 | \-1.91 |
| \-1.9 | 1 | \-1.9 |
| 1.91 | 0 | 1 |
| 1.91 | 1 | 1.9 |
| 1.91 | 2 | 1.91 |
| 7.86 | 0 | 7 |
| 7.86 | 1 | 7.8 |
| 7.86 | 2 | 7.86 |
| 4.99 | 0 | 4 |
| 4.99 | 1 | 4.9 |
| 4.99 | 2 | 4.99 |
| 12.344 | 0 | 12 |
| 12.344 | 1 | 12.3 |
| 12.344 | 2 | 12.34 |
| 16.367 | 0 | 16 |
| 16.367 | 1 | 16.3 |
| 16.367 | 2 | 16.36 |