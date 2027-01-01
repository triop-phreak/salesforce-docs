---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2938fab51091c6e3e1d4b0d63c07c99b502240aeb63780eecb75d4d712712af3
title: trim Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_trim.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_trim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 857856c538a08db86bf94dc15e5a2a273d39f564768ff470472513ef38844930
description: Removes the specified substring from the beginning and end of a string. To remove leading and trailing spaces, do not specify a substring.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# trim Function

Removes the specified substring from the beginning and end of a string. To remove leading and trailing spaces, do not specify a substring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip Use the trim function in a SAQL query to trim other types of characters.

`trim(string,[substring])`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to remove the specified substring from. |
| substring | Optional. The value removed from the string. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

You want to remove the two leading spaces before and after a string.

```
trim("  Spaces Before and After  ")
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_trim.png)