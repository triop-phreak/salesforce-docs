---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b4bfa978921b535ccc96732b1739b1c3aaf2e490a3c3b53be0493d3b435e6c1
title: Query Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_query.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_query.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc5a3dbcf4f3a08e9d34864b8d1a1559a6df1c9674f9e000d74da27db42e49d
description: Creates a SOQL query based on an input. Only use the Query class as a subquery of SetCondition. To build a complex WHERE clause, pass SetCondition to ConditionBuilder.
products:
  - Life Sciences
release: "264"
---
# Query Class

Creates a SOQL query based on an input. Only use the Query class as a subquery of SetCondition. To build a complex WHERE clause, pass SetCondition to ConditionBuilder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor()

Creates an empty instance of Query.

## select(field)

Specifies the field name to select. Only one field name can be selected. Returns an instance of Query.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| field | String | The name of the field to select. |

## from(sObjectType)

Specifies the object to query. Returns an instance of Query.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| sObjectType | String | The name of the object to query. |

## where(condition)

Specifies the where condition for the query. Returns an instance of Query.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| condition | Condition | The condition to use as part of the query. |

## getRequiredFields()

Returns the required fields for a specified object type.

This method is supported only on desktop and doesn’t work on the Life Sciences Cloud mobile app.

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "Account",
    new SetCondition(
        "Id",
        "IN",
        new Query()
            .select("AccountId")
            .from("Visit")
            .where(new FieldCondition("Status", "=","Planned"))
    )
).build();

// Returns: "Id IN (SELECT AccountId FROM Visit WHERE Status = \'Planned\')"
```