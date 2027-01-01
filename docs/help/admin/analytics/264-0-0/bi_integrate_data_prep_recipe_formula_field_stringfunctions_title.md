---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa1cbe2435021af61a7fee7e4d7d7e49a82cfe21d755319eaccaffe4e7df49fa
title: title Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_title.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_title.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87fc976f169906e1740ff379c41f26d68e0cadafb69f216a6473794a80155fa7
description: Returns the string with the initial character of every word in uppercase and the remaining characters in lowercase. For example, “united states” becomes “United States.”
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# title Function

Returns the string with the initial character of every word in uppercase and the remaining characters in lowercase. For example, “united states” becomes “United States.”

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`title(string)`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string on which to apply title casing. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example You want to apply title casing on the opportunity names to ensure consistent casing on these values.

```
title([Opp_Name])
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_title.png)