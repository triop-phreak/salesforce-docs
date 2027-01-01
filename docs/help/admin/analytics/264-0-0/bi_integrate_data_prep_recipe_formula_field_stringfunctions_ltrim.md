---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf626a03cac63430be974ad85767fb8f680ea6a170aadb18053fcb1181f49573
title: ltrim Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_ltrim.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_ltrim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd6c1f346619faf39396ca0f327bedd224c165e1d9882b82334b948bab60b58c
description: Removes the specified substring from the beginning of a string. To remove leading spaces, do not specify a substring.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# ltrim Function

Removes the specified substring from the beginning of a string. To remove leading spaces, do not specify a substring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`ltrim(string,[substring])`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to remove the leading spaces or specified substring from. |
| substring | Optional. The value removed from the string. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example You want to trim a string with 5 leading space characters.

```
ltrim("     5 Spaces Before")
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_ltrim.png)