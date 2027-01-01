---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5112d47bbe3a1c7322971272a0913c6ad10f51616ba3b19913c53897426a5b4e
title: OrCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_script_class_orcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_script_class_orcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ead32ea37f9560cdc360a1159db49d5e7db3d7c44b964457ec48b171c81e030
description: Builds a SOQL condition that combines multiple nested conditions with the OR operator, so the condition matches when any nested condition is true. Extends GroupCondition.
products:
  - Life Sciences
release: "264"
---
# OrCondition Class

Builds a SOQL condition that combines multiple nested conditions with the OR operator, so the condition matches when any nested condition is true. Extends GroupCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor()

Builds a GroupCondition with OR as the nesting operator.

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "HealthcareProvider",
    new OrCondition()
        .add(new FieldCondition("Status", "=", "Active"))
        .add(new FieldCondition("IsPrimaryProvider", "=", true))
).build()
 
// Returns: "(Status = \'Active\') OR (IsPrimaryProvider = true)"
```