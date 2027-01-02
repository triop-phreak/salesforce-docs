---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7e48c126379095c0dd3257f95dc7b3d76005870b3645ec80e1d3f812021f48
title: Promotion Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-promotion-rule.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7900ec87d48483df1e211cc5021aca0d13853cc366f67f2a9f07efda5f22b900
products:
  - Marketing
---

# Promotion Rule

Output representation of the details of a promotion rule.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|The API name of the promotion rule.|Small, 61.0|61.0|
|`description`|String|The description of the promotion rule.|Small, 61.0|61.0|
|`hasNo​Qualification​Criteria`|Boolean|Indicates whether the promotion rule can be applied without any qualification criteria (`true`) or not (`false`).|Small, 65.0|65.0|
|`isEligibility​Rule`|Boolean|Indicates whether the rule is the promotion eligibility rule (`true`) or not (`false`).|Small, 61.0|61.0|
|`isRuleFor​AllEligible​Categories`|Boolean|Indicates whether the rule applies to all eligible categories associated with the promotion (`true`) or not (`false`).|Small, 65.0|65.0|
|`isRuleFor​AllEligible​Products`|Boolean|Indicates whether the rule applies to all eligible products associated with the promotion (`true`) or not (`false`).|Small, 65.0|65.0|
|`name`|String|The name of the promotion rule. A promotion consists of two types of rules. The eligibility rule decides which products, categories, stores, store groups, and customers are eligible for the promotion. The template rules decide which customer activities are eligible for the promotion and the rewards available for each eligible customer activity.|Small, 61.0|61.0|
|`ruleActionList`|[Rule Action](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-action.md)[]|The list of actions that belong to the rule.|Small, 61.0|61.0|
|`ruleFilter​CriteriaList`|[Rule Filter Criteria](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-filter-criteria.md)[]|The list of filter criteria that belong to the rule.|Small, 61.0|61.0|
|`rule​ParameterList`|[Rule Parameter](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-parameter.md)[]|The list of parameters that belong to the rule.|Small, 61.0|61.0|
|`sequenceNumber`|Integer|The sequence number of the rule in the promotion rules list.|Small, 61.0|61.0|

