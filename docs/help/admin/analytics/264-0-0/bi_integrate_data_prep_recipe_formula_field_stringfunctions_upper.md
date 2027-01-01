---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3941eb71b9d9f6d61cd8d72949a6c3e48422720f4a5a140ba0987276131cef08
title: upper Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_upper.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_upper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1365abf46e6fdfb4976ae211b63c1babbdcd5aa055114893e6fc5ff43ce185
description: Returns the string with all characters in uppercase. If string is null, then the result is null.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# upper Function

Returns the string with all characters in uppercase. If string is null, then the result is null.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`upper(string)`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to convert to uppercase. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example You have a column Owner\_First\_Name that accepts freeform entry for users to enter their first name. As a result, some names are in uppercase, some in lowercase, and others in mixed case. To convert them to all uppercase characters to make the casing consistent, use the following formula.

```
upper([Owner_First_Name"])
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_upper.png)