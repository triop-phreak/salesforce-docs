---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 069518c8a4c74c1201399a00f69a72023cdf955c2d067390e68e7e6721525dc7
title: Promotion Rules List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-rules-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-rules-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05bf61b9a7655daa31c20e2b7992d8a55379804bb39dbda8d64110e2f225f3b3
products:
  - Marketing
---

# Promotion Rules List

Output representation of an eligible promotion rule.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ruleName`|String|Name of the eligible promotion rule.|Small, 60.0|60.0|
|`rulePriority`|Integer|Rule priority in the promotion which is eligible for rewards.|Big, 59.0|59.0|
|`ruleRewards`|[Promotion Reward Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-reward-details.md) []|Rewards associated with the eligible rule.|Small, 60.0|60.0|

