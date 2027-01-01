---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1838f0f23ded0435f5aa7508a0a7b1a8c93d6174c2213a8bc8b3327f618985f8
title: concat Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_concat.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_concat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a70e248893d26854a4ec136bb2ab94fbbf705034d5ea35300d58a6f4b587d6b
description: Returns a string by concatenating the values of the specified columns and input strings. For example, to display the close date as MM-DD-YYYY, concatenate the Close_Date_Month column, Close_Date_Day column, and Close_Date_Year column, and add a dash between each of them.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# concat Function

Returns a string by concatenating the values of the specified columns and input strings. For example, to display the close date as MM-DD-YYYY, concatenate the Close\_Date\_Month column, Close\_Date\_Day column, and Close\_Date\_Year column, and add a dash between each of them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`concat(string1,string2,...)`

## Arguments

 
| Argument | Description |
| --- | --- |
| string1 | First dimension field or text string to include in the concatenated value. |
| string2 | Second dimension field or text string to include. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This function also appears in the Suggestion bar when you select multiple dimension columns in the recipe editor.

![The suggested functions appears in the Einstein Suggestions box at the bottom of the recipe editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_concatenate_suggestionBar.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example To create the full name, concatenate the first and last name with a space in between them as shown in the following formula.

```
concat([OwnerId.FirstName]," ",[OwnerId.LastName])
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_concat.png)