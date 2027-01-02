---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ec1683d0f681d5b38c04fa2ea921acaef81fc0d3a368b251037173990711e2b
title: Rule Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-rule-action.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ee9a1d94acd2f6e255c921681b4eadb16adf18078156a302d40047ecdd49af3
products:
  - Marketing
---

# Rule Action

Output representation of the details of a promotion rule action.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionType`|String|The type of promotion rule action.|Small, 61.0|61.0|
|`name`|String|The name of the action associated with either a promotion rule or a promotion rule criteria.|Small, 61.0|61.0|
|`ruleAction​ParameterList`|[Rule Action Parameter](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-action-parameter.md)[]|The list of action parameters that belong to the rule or criteria action.|Small, 61.0|61.0|
|`sequenceNumber`|Integer|The sequence number of the action in either a promotion rule or a promotion rule criteria.|Small, 61.0|61.0|

