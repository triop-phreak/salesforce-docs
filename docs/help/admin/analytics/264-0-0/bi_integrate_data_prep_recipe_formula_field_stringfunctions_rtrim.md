---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb3e5d76056738ab7032976a90395466a5d58fcb7a1bf34b995fbb7f819d43e
title: rtrim Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_rtrim.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_rtrim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded12c02c54835d47489dc9e5de8522f218d966d1c63650c6957aec9cf8b6737
description: Removes the specified substring from the end of a string. To remove trailing spaces, do not specify a substring.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# rtrim Function

Removes the specified substring from the end of a string. To remove trailing spaces, do not specify a substring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`rtrim(string,[substring])`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to remove the trailing spaces or specified substring from. |
| substring | Optional. The value to remove from the string. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example You want to trim the 2 trailing space characters from a string.

```
rtrim("2 Spaces After  ")
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_rtrim.png)