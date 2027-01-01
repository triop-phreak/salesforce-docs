---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5bd8e0b9453fc2641ffd19959c0716ff9661f96c2a52ba0dc24ced83b7daf62
title: roundUpToNearestMultipleOf(value, base)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_rounduptonearestmultiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounduptonearestmultiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17d4770b4830d540ebd37af34059857732f6ebd9e225c32484fb358789034fe
description: This function returns a value that’s rounded to the next greater multiple of base.
products:
  - Consumer Goods
release: "264"
---
# roundUpToNearestMultipleOf(value, base)

This function returns a value that’s rounded to the next greater multiple of base.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- value: Decimal value to round.
- base: Base integer.

## Returns

- integer: Next greater multiple of base.

## Sample Usage

Utils.roundUpToNearestMultipleOf(12,5)

## Example Results of roundUpToNearestMultipleOf(value, base)

    
| Value | Base | Result |
| --- | --- | --- |
| 12 | 5 | 15 |
| 34 | 7 | 35 |
| 18 | 9 | 18 |