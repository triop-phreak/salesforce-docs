---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d465fa5a44b6209616ea73b47ff1f88763ef8360c964616a54284da9b13e981
title: roundDownToNearestMultipleOf(value, base)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_rounddowntonearestmultiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounddowntonearestmultiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee95351805d11d3eaafcc4ac684967c7ba0a12ec2801f6839a23b6f6b0ff06e4
description: This function returns a value that’s rounded to the next smaller multiple of base.
products:
  - Consumer Goods
release: "264"
---
# roundDownToNearestMultipleOf(value, base)

This function returns a value that’s rounded to the next smaller multiple of base.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- base: Base integer.

## Returns

- integer: Next smaller multiple of base.

## Sample Usage

Utils.roundDownToNearestMultipleOf(12,5)

## Example Results of roundDownToNearestMultipleOf(value, base)

    
| Value | Base | Result |
| --- | --- | --- |
| 12 | 5 | 10 |
| 34 | 7 | 28 |
| 18 | 9 | 18 |