---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d13b5fa3233cab7ef2b45eb5b76e625149f17c31b2bf9f0b0a771f285b7d67d
title: SetCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_setcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_setcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d112ede6451397475e65126456441daccd3b8775bb7347f02bd9dc83967c86
description: Builds a SOQL condition for a field whose value is in a specified range. Extends OperatorCondition.
products:
  - Life Sciences
release: "264"
---
# SetCondition Class

Builds a SOQL condition for a field whose value is in a specified range. Extends OperatorCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(field, operator, values)

Creates an instance of SetCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| field | String | The name of the field to use as part of a condition. |
| operator | String | The operator to use as part of a condition. |
| value | Array or Query | An array of values to use as part of a condition, or an instance of a Query object that specifies the field values to query. |

## getRequiredFields(objectType)

Returns the required fields for a specified object type. This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| objectType | String | The name of the object to get the required fields for. |

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
   "Inquiry",
   new SetCondition(
       "Type",
       "IN",
       ["MedicalInquiry", "ProductInformation"],
   )
).build()
 
// Returns: "Type IN (\'MedicalInquiry\',\'ProductInformation\')" 
```