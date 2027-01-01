---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ed3fe700642cf28d0e28c3df770c431f24415133b6f376de7912970f187aa0
title: AndCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_andcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_andcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af777df9d49b3e0e6b87de16dc3767594945e88feaec1dafbca62a8a68b8a146
description: Builds a SOQL condition that combines multiple nested conditions with the AND operator, so the condition matches only when all nested conditions are true. Extends GroupCondition.
products:
  - Life Sciences
release: "264"
---
# AndCondition Class

Builds a SOQL condition that combines multiple nested conditions with the AND operator, so the condition matches only when all nested conditions are true. Extends GroupCondition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor()

Builds a GroupCondition with AND as the nesting operator.

## toSoql()

Returns the generated SOQL query as a string.

## Example

```javascript
await new ConditionBuilder(
    "HealthcareProvider",
    new AndCondition()
        .add(new FieldCondition("Status", "=", "Active"))
        .add(new FieldCondition("IsPrimaryProvider", "=", true))
).build()
 
// Returns: "(Status = \'Active\') AND (IsPrimaryProvider = true)" 
```