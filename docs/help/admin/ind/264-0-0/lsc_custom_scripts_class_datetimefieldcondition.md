---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4948ebb8aeaea6665f371ae953798335250118b45e12d565cb52536ae504b26
title: DateTimeFieldCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_datetimefieldcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_datetimefieldcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a3dfb3312eed591601e0b67f0299beca74a5735c4b82394512a323c8ace2767
description: Builds a SOQL condition for a datetime field based on the specified operator. Extends FieldCondition.
products:
  - Life Sciences
release: "264"
---
# DateTimeFieldCondition Class

Builds a SOQL condition for a datetime field based on the specified operator. Extends FieldCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(dateTimeField, operator, dateTimeValue)

Creates an instance of DateTimeFieldCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| dateTimeField | String | The name of the field to use as part of a condition. |
| operator | String | The operator to use as part of a condition. |
| dateTimeValue | Date | The date to use as part of a condition. |

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "Inquiry",
    new DateTimeFieldCondition("CreatedDate", "=", new Date())
    ).build()
    
    // Returns: "CreatedDate = 2024-08-12T12:47:55.594Z" 
   
```