---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecca95a4920ee4387a463b2514e5856f8bd7dd3952a4f229b185295759219103
title: FieldCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_fieldcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_fieldcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9689e5aeb3323f5830bd4eff9a850f5b4644e8868501d50bd8412efe54dd0823
description: Builds a SOQL condition for a field based on the specified operator. Extends OperatorCondition.
products:
  - Life Sciences
release: "264"
---
# FieldCondition Class

Builds a SOQL condition for a field based on the specified operator. Extends OperatorCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(field, operator, value)

Creates an instance of FieldCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| field | String | The name of the field to use as part of a condition. |
| operator | String | The operator to use as part of a condition. |
| value | String | The value to use as part of a condition. A null value is supported for the = and != operators. |

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
   "Inquiry",
   new FieldCondition("Type", "=", "MedicalInquiry")
).build()
 
// Returns: "Type = 'MedicalInquiry'" 
```