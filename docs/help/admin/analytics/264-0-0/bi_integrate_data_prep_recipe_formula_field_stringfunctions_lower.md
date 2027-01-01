---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcffa28436788464b9559176939275feda6be9037202f23c83695432fbe12241
title: lower Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_formula_field_stringfunctions_lower.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_formula_field_stringfunctions_lower.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 904eb6f44a3d8ed60fd200a60ee0f065474437f9c1ad6bd1c4ac194d2b2c7602
description: Returns a string with all characters from the input string in lowercase. If the input string is null, then the result is null.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# lower Function

Returns a string with all characters from the input string in lowercase. If the input string is null, then the result is null.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Syntax

`lower(string)`

## Arguments

 
| Argument | Description |
| --- | --- |
| string | Dimension field or text string to convert to lowercase. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example The AccountId.Industry column uses different casing for industries, like “Media” and “media.” To apply consistent casing to the columns values, convert them to lowercase using the following formula.

```
lower([AccountId.Industry])
```

![Enter the function in the Formula section of the Preview tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_recipe_stringFunction_lower.png)