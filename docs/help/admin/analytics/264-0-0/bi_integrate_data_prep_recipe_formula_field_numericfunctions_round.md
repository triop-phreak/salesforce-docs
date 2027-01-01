---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa2b5f6d6bd392ea9f2caa99b7cdf46607981517a05e395fd79b2b5823b3df2
title: round Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_numericfunctions_round.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_numericfunctions_round.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3eb920a83b966d73df7987d4fcda0213679b70c6962cd4806610d1f5b1d2bce
description: Returns the nearest number to a number you specify, constraining the new number by a specified number of digits.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# round Function

Returns the nearest number to a number you specify, constraining the new number by a specified number of digits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`round(number, numberOfDigits)`

## Arguments

 
| Argument | Description |
| --- | --- |
| number | Literal value or measure field that you want to round. |
| numberOfDigits | Literal value or measure field that specifies the number of digits to which the specified number will be rounded. |