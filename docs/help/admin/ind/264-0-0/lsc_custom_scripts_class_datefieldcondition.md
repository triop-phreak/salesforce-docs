---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44861da92a50c9a4f4e501247d0bf56d8d3b1aeedf5330f1245429776f52853c
title: DateFieldCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_datefieldcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_datefieldcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a48be5b7999370d0557f2b7bb7fd21309caa43cc3aedc1bffb95bed9b72b21d
description: Builds a SOQL condition for a date field based on the specified operator. Extends FieldCondition.
products:
  - Life Sciences
release: "264"
---
# DateFieldCondition Class

Builds a SOQL condition for a date field based on the specified operator. Extends FieldCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(dateField, operator, dateValue)

Creates an instance of DateFieldCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| dateField | String | The name of the field to use as part of a condition. |
| operator | String | The operator to use as part of a condition. |
| dateValue | Date | The date to use as part of a condition. |

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "HealthcareProvider",
    new DateFieldCondition("InitialStartDate", "=", new Date())
).build()
 
// Returns: "InitialStartDate = 2024-08-12" 
```