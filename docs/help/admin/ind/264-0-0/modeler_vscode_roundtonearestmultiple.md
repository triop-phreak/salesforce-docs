---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0d7a9050004b445bd41ee6108ccf369d3e4bde3150dfb6fb0054d03f522847
title: roundToNearestMultipleOf(value, base)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_roundtonearestmultiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundtonearestmultiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c9f90616e9f840360780503cb32ea5201a00d3ed92188e90cc16b3e13b7992
description: This function returns a value that’s rounded to the closest multiple of base.
products:
  - Consumer Goods
release: "264"
---
# roundToNearestMultipleOf(value, base)

This function returns a value that’s rounded to the closest multiple of base.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- base: Base integer.

## Returns

- integer: Closest multiple of base.

## Sample Usage

Utils.roundToNearestMultipleOf(12,5)

## Sample Results of roundToNearestMultipleOf(value, base)

    
| Value | Base | Result |
| --- | --- | --- |
| 12 | 5 | 10 |
| 34 | 7 | 35 |
| 18 | 9 | 18 |