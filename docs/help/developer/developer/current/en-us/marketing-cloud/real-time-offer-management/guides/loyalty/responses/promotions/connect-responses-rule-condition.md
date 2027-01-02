---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61b8dc185365af3877cb86675da400459f551222886448ee5a494277cbd61078
title: Rule Condition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-rule-condition.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-condition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e424fb09625e1d9f9f893c6fa0abccf10152ea2d2f1d6d6d91f48b0dfb14f8bf
products:
  - Marketing
---

# Rule Condition

Output representation of the details of a promotion rule condition.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`matchType`|String|Specifies whether the condition qualifies as true when all the values in the value list match the condition's requirements or when any one of the values in the value list match the condition's requirements.|Small, 61.0|61.0|
|`operator`|String|The operator of the rule filter criteria condition.|Small, 61.0|61.0|
|`parameterName`|String|The name of the parameter that's used to define the rule filter criteria condition.|Small, 61.0|61.0|
|`sequenceNumber`|Integer|The sequence number of the rule filter criteria condition in the rule condition list.|Small, 61.0|61.0|
|`valueList`|String[]|The value that the rule filter criteria checks the parameter against.|Small, 61.0|61.0|
|`valueType`|String|Specifies the type of the value.|Small, 61.0|61.0|

