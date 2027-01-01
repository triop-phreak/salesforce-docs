---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e697419b13237d310a3c49ffaa756a365dc4d1da17e8974781d39f591f022d4b
title: round(value, precision, mode)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_round.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_round.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42be78663943ca762aa686e7f3b118b4252ce6d1714d92070a2d0715e408ee9d
description: This function returns a value that’s rounded to the specified number of digits in the precision parameter.
products:
  - Consumer Goods
release: "264"
---
# round(value, precision, mode)

This function returns a value that’s rounded to the specified number of digits in the precision parameter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- precision: Number of digits to round to an integer.
- mode: Rounding mode or type (an enumeration)

let ROUNDING\_TYPE = {"FINANCIAL": 1,"UP": 2,"DOWN": 3};

If the value of mode is 1, financial rounding is performed.

If the value of mode is 2, round up is performed.

If the value of mode is 3, round down is performed.

## Returns

- value: Decimal value rounded to the specified number of digits.

## Sample Usage

Utils.round(value, 1, 1)

## Example Results of round(value, precision, mode)

    
| Value | Precision | Result Mode=1 | Result Mode=2 | Result Mode=3 |
| --- | --- | --- | --- | --- |
| \-1.91 | 0 | \-2 | \-1 | \-2 |
| \-1.91 | 1 | \-1.9 | \-1.9 | \-2 |
| \-1.91 | 2 | \-1.91 | \-1.91 | \-1.91 |
| 1.91 | 0 | 2 | 2 | 1 |
| 1.91 | 1 | 1.9 | 2 | 1.9 |
| 1.91 | 2 | 1.91 | 1.91 | 1.91 |
| 7.86 | 0 | 8 | 8 | 7 |
| 7.86 | 1 | 7.9 | 7.9 | 7.8 |
| 7.86 | 2 | 7.86 | 7.86 | 7.86 |
| 4.99 | 0 | 5 | 5 | 4 |
| 4.99 | 1 | 5 | 5 | 4.9 |
| 4.99 | 2 | 4.99 | 4.99 | 4.99 |
| 12.344 | 0 | 12 | 13 | 12 |
| 12.344 | 1 | 12.3 | 12.4 | 12.3 |
| 12.344 | 2 | 12.34 | 12.35 | 12.34 |
| 16.367 | 0 | 16 | 17 | 16 |
| 16.367 | 1 | 16.4 | 16.4 | 16.3 |
| 16.367 | 2 | 16.37 | 16.37 | 16.36 |