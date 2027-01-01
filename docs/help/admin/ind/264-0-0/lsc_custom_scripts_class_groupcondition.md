---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 587e75b8db702de1830c7f20c8e4784f48cc779758dc3fa5844ddc8db3c0c149
title: GroupCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_groupcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_groupcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72fd7fdc87ae0762af6368a2828696359f7df85d8e7c518316e28d187a0c96fd
description: Builds a SOQL condition based on multiple nested conditions. Extends Condition.
products:
  - Life Sciences
release: "264"
---
# GroupCondition Class

Builds a SOQL condition based on multiple nested conditions. Extends Condition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(nestingOperator)

Creates an instance of GroupCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| nestingOperator | String | The operator to use between nested conditions. Supported operators are AND and OR. |

## add(condition)

Adds a nested condition to the group condition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| condition | Condition | The condition to add to the group condition. |

## getRequiredFields(objectType)

Returns the required fields for a specified object type.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| objectType | String | The name of the object to get the required fields for. |

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "HealthcareProvider",
    new GroupCondition("AND")
        .add(new FieldCondition("Status", "=", "Active"))
        .add(new FieldCondition("IsPrimaryProvider", "=", true))
).build()
 
// Returns: "(Status = \'Active\') AND (IsPrimaryProvider = true)" 
```