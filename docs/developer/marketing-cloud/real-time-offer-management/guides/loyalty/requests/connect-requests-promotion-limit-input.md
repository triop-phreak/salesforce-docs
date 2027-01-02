---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e4ec2387efbd725c2e00f2b42f0e5da4502baa363aaa28790ce8bd7f981b843
title: Promotion Limit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-promotion-limit-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-limit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 277b97be48a2bb2323a96ff904f9f9ba4d69f25c3dc576caeb40d887574e47e2
products:
  - Marketing
---

# Promotion Limit Input

Input representation details of the promotion limits.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`liabilityLimit`|Double|Maximum financial liability that the promotion can incur.|Optional|60.0|
|`liabilityPer​CustomerLimit`|Double|Maximum financial liability per customer that the promotion can incur.|Optional|60.0|
|`loyaltyProgram​Currency`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the active loyalty program currency associated with loyalty points.|Optional|60.0|
|`perCart​Limit`|Integer|Maximum number of carts the promotion applies to.|Optional|60.0|
|`perLine​ItemLimit`|Integer|Maximum number of cart items the promotion applies to.|Optional|60.0|
|`pointsLimit`|Double|Maximum number of points that the promotion can credit.|Optional|60.0|
|`pointsPer​CustomerLimit`|Double|Maximum number of points that the promotion can credit to a customer.|Optional|60.0|
|`rewardLimit`|Integer|Maximum number of rewards that can be issued by the promotion.|Optional|63.0|
|`totalUsageLimit`|Integer|Maximum number of times the promotion can be applied in total.|Optional|64.0|
|`usePer​CustomerLimit`|Integer|Maximum number of times the promotion can be applied for a customer.|Optional|60.0|
|`vouchersLimit`|Integer|Maximum number of vouchers that the promotion can issue.|Optional|60.0|
|`vouchersPer​CustomerLimit`|Integer|Maximum number of vouchers that the promotion can issue to a customer.|Optional|60.0|

