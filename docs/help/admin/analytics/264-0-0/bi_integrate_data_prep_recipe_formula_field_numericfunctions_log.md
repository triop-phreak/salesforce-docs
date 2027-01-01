---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55b58528f0377d6deab246c5a33838f0106de6cdddb203831802be68c0f59678
title: log Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_numericfunctions_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_numericfunctions_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d1c9af3ad4cf9327dd9edc607424b4c92db2d115da58aa9b1fa49f630376886
description: Returns the logarithm of a number in the base you specify.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# log Function

Returns the logarithm of a number in the base you specify.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`log(base, number)`

## Arguments

 
| Argument | Description |
| --- | --- |
| base | Literal value or measure field used as the base of the logarithm. |
| number | Literal value or measure field that you want to take the logarithm of. |