---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38fe485a19605f5c72a4208c45c58cbc3b29b812f3309d9d5e22ccc0f27f151c
title: replace Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_replace.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_replace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f76dc7226c969593cb002938155706cb9073778aca3bde33c6fa539ecbc481e8
description: Replaces a substring with the specified characters. If any of the arguments are null, then the function returns null. This function is case-sensitive.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# replace Function

Replaces a substring with the specified characters. If any of the arguments are null, then the function returns null. This function is case-sensitive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`replace(string,searchString,replacementString)`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string that contains the substring to be replaced. |
| searchString | Substring to replace. If searchString is an empty string, the function returns null. |
| replacementString | The value that replaces the substring. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip To replace null values in a dimension or date column, use the Replace transformation and select the **Search for null** option.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example To change the account name from “salesforce.com” to “Salesforce” in the Account\_Name column, use the following formula.

```
replace([Account_Name],"salesforce.com","Salesforce")
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_replace.png)