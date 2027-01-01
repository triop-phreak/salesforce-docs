---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a02f759c3ef69cff5f2daa101430d8b6db491ff801415fa6cfcc5b81e3a52cab
title: substr Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_substr.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_substr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 249b79baaae130001b34a7c1026b978b117ff392d73abd0f74d49a37b063a034
description: Returns characters from the string, starting at the specified position and of the specified length.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# substr Function

Returns characters from the string, starting at the specified position and of the specified length.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`substr(string,position,[length])`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to extract the substring from. |
| position | The starting character position of the substring. The first character in a string is at position 1. If position is negative, then the position is relative to the end of the string. So a position of -1 denotes the last character. |
| length | Optional. The number of characters to return. If length is 0, the output is an empty string. If length is negative, then the function returns null. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example You want to return the 13th, 14th, and 15th character from each account ID.

```
substr([Account_Id],13,3)
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_substr.png)