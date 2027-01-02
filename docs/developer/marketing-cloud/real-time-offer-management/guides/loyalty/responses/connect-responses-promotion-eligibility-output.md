---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56213f0fe5783fc85199c1f7af38c5173b7f58e6cb03385c1cf20a1124456444
title: Promotion Eligibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-eligibility-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligibility-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47ba5156deee8d258b1c4f8dd35dac15ec35b23d1586644da5da1461cb77079
products:
  - Marketing
---

# Promotion Eligibility

Output representation of the promotion eligibility criteria.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`areAll​LoyaltyMembers​Eligible`|Boolean|Indicates whether all loyalty members are eligible (`true`) or not (`false`).|Small, 60.0|60.0|
|`eligibleCampaign`|String|A campaign whose members are eligible for the promotion.|Small, 60.0|60.0|
|`eligibleChannels`|[Promotion Eligible Channel Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligible-channel-output.md) []|Channels that are eligible for the promotion.|Small, 60.0|60.0|
|`eligible​CustomerEvents`|[Events Detail Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-events-detail-output.md)|Customer events that are eligible for the promotion.|Small, 60.0|60.0|
|`eligible​EnrollmentPeriod`|[Promotion Eligible Enrollment Period Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-eligible-enrollment-period-output.md)|Dates within which customers can enroll for the promotion.|Small, 60.0|60.0|
|`eligible​LoyaltyPartner​Products`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|List of loyalty partner products that are eligible for the promotion.|Small, 60.0|60.0|
|`eligibleLoyaltyTiers`|[Eligible Loyalty Tiers Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-eligible-loyalty-tiers-output.md) []|Loyalty tiers eligible for the promotion.|Small, 60.0|60.0|
|`eligible​ProductCategories`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|Product categories eligible for the promotion.|Small, 60.0|60.0|
|`eligibleProducts`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|Products eligible for the promotion.|Small, 60.0|60.0|
|`eligibleSegments`|[Name And Id Output](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-name-and-id-output.md) []|Segments eligible for the promotion.|Small, 60.0|60.0|
|`productCatalog`|String|Product catalog eligible for the promotion.|Small, 60.0|60.0|

