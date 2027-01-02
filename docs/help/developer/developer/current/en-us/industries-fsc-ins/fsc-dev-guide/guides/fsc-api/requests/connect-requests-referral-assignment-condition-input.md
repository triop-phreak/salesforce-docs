---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c470d694299e70d8db95470dbf50b7fdb277bc968e2018b74d11b93db5381d15
title: Referral Assignment Condition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-condition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-condition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6695846b7d2280b669cb2afe8649830365da39c2b519101597ebb12896ba95
products:
  - Financial Services
---

# Referral Assignment Condition Input

A single field-operator-value condition used in a referral assignment rule.

## JSON Example


```nolang
{
  "fieldApiName": "Referral_Product__c",
  "operator": "Equals",
  "values": ["homeloan"]
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`fieldApiName`|String|API name of the field. It’s the context definition tag name on the referral record, for example, `Referral_Product__c`.|Required|67.0|
|`operator`|String|Operator used to evaluate the field value. Valid values are:<ul><li>`Equals`</li><li>`NotEquals`</li><li>`LessThan`</li><li>`LessThanOrEquals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEquals`</li><li>`Between`</li><li>`IsNotNull`</li><li>`IsNull`</li><li>`Contains`</li><li>`DoesNotContain`</li><li>`In`</li><li>`NotIn`</li><li>`StartsWith`</li><li>`EndsWith`</li></ul>|Required|67.0|
|`values`|String[]|Comparison values for the selected operator. Use two values for `Between`. Use one or more values for `In` or `NotIn`.|Optional|67.0|

