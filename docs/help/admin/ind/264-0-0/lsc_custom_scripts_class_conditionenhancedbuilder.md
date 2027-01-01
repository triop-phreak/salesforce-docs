---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf69d1546d25b7bc8f40218bb6959198bf1cea416912c157ed06da97a3239a44
title: ConditionEnhancedBuilder Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_conditionenhancedbuilder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_conditionenhancedbuilder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bee8bb22d0a39ac173084fcd792ab95fcc88f312ec516a3bf31698ac3caee9e0
description: Serves the same purpose as the ConditionBuilder class. Only use the ConditionEnhancedBuilder class with the db.bulkQuery function. The ConditionEnhancedBuilder class doesn’t validate whether the current user has access to the fields that are used in the query conditions.
products:
  - Life Sciences
release: "264"
---
# ConditionEnhancedBuilder Class

Serves the same purpose as the ConditionBuilder class. Only use the ConditionEnhancedBuilder class with the db.bulkQuery function. The ConditionEnhancedBuilder class doesn’t validate whether the current user has access to the fields that are used in the query conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(objectType, condition)

Creates an instance of ConditionEnhancedBuilder.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| objectType | String | The object for which the query is built. |
| condition | Condition | The condition to use for the query. |

## build()

Returns a JavaScript object with a SOQL string and a map of fields that are listed in the condition for each JavaScript object.

## Example

```javascript
await new ConditionEnhancedBuilder(
   "Account",
   new FieldCondition("Name", "=", "sForce")
).build()
 
/** 
 * Returns this JavaScript object:
 * {
 *     soqlString: "Name = 'sForce'",
 *     fieldNamesByObjectNames: {"Account": ["Name"]}
 * }
 */
```