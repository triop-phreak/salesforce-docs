---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d99d398a114beb011e493f768856f67fc43e675d0af44a885e498468441090d
title: Rule Filter Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-rule-filter-criteria.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-filter-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcb68d99dc6ef080593d5e75807f08ae971687fb26ba64f7740b31f0d02da89f
products:
  - Marketing
---

# Rule Filter Criteria

Output representation of the details of a promotion rule filter criteria.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`conditionLogic`|String|The condition logic of the promotion rule's filter criteria.|Small, 61.0|61.0|
|`name`|String|The name of the promotion rule's filter criteria.|Small, 61.0|61.0|
|`parent​FilterCriteria`|String|The parent filter criteria that the promotion rule filter criteria belongs to.|Small, 61.0|61.0|
|`ruleActionList`|[Rule Action](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-action.md)[]|The list of actions that belong to the promotion rule filter criteria.|Small, 61.0|61.0|
|`rule​ConditionList`|[Rule Condition](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-condition.md)[]|The list of conditions that belong to the promotion rule filter criteria.|Small, 61.0|61.0|
|`sequenceNumber`|Integer|The sequence number of the promotion rule's filter criteria in the promotion rule.|Small, 61.0|61.0|
|`type`|String|Specifies the type of promotion rule filter criteria.|Small, 61.0|61.0|

