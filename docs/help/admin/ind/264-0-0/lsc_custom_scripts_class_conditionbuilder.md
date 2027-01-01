---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 324192226ed113314c4567a5924ed11e533ed8e590b1fd5fb75b58fd3e60bf05
title: ConditionBuilder Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_conditionbuilder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_conditionbuilder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a064924369979287003902d024f0c2770f1b699b63f5df2c8f9de4196c2c13
description: Builds a WHERE clause to use as part of a SOQL query. Validates if the current user has access to the fields that are used in conditions.
products:
  - Life Sciences
release: "264"
---
# ConditionBuilder Class

Builds a WHERE clause to use as part of a SOQL query. Validates if the current user has access to the fields that are used in conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(objectType, condition)

Creates an instance of ConditionBuilder.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| objectType | String | The object for which the query is built. |
| condition | Condition | The condition to use for the query. |

## build()

Builds the condition based on the provided object and condition. Checks if the user has access to the fields that are used in conditions, and returns an exception if they don’t have access.

## Example

```javascript
await new ConditionBuilder(
   "Account",
   new FieldCondition("Name", "=", "sForce")
).build()
 
// Returns: "Name = 'sForce'"
```