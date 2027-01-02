---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a02b19e78204544b5d0f5326883fbd9a500075fc6db338a2adbbb5ec0f5ef39
title: Promotion Eligibility Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-promotion-eligibility-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-eligibility-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 952aa17580c6e0f0f533ae8b9413eb7d79e57c121fb060929647382236f36e2f
products:
  - Marketing
---

# Promotion Eligibility Input

Input representation details of the promotion eligibility criteria.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`areAllLoyalty​MembersEligible`|Boolean|Indicates whether all loyalty members are eligible for the promotion ( `true` ) or not ( `false` ). If this field is set to true, you can’t specify loyalty tiers whose members are eligible for the promotion.|Optional|60.0|
|`eligibleCampaign`|[Name ​And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the marketing campaign whose members are eligible for the promotion. Specify either an eligible campaign, a list of eligible segments, or loyalty tiers in a request, but not all. To specify an eligible marketing campaign, you must have the Marketing license.|Optional|60.0|
|`eligibleChannels`|[Promotion ​Eligible Channel Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-eligible-channel-inpu.md) []|Channels that are eligible for the promotion.|Optional|60.0|
|`eligibleClubs`|ConnectApi.Eligible​ClubsInputRepresentation[]|List of clubs whose members are eligible for the promotion.|Optional|64.0|
|`eligibleCoupons`|ConnectApi.Eligible​CouponInputRepresentation[]|Coupons that are eligible for the promotion|Optional|63.0|
|`eligible​CustomerEvents`|[Events Detail Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-events-detail-input.md)|Details of the customer events that the promotion is eligible for.|Optional|60.0|
|`eligible​Enrollment​Period`|[Eligible Enrollment Period Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-eligible-enrollment-period-input.md)|Period during which customers can enroll in the promotion.|Optional|60.0|
|`eligibleLoyalty​PartnerProducts`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|IDs or names of the loyalty partner products that are eligible for the promotion. You can specify only products that belong to loyalty partners associated with the specified loyalty program. Specify either a list of products and categories, or a list of loyalty partner products in a request, but not both.|Optional|60.0|
|`eligible​LoyaltyTiers`|[Eligible Loyalty Tiers Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-eligible-loyalty-tiers-inpu.md) []|List of loyalty program tiers whose members are eligible for the promotion. Specify either an eligible campaign, a list of eligible segments, or loyalty tiers in a request, but not all.|Optional|60.0|
|`eligibleProduct​Categories`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|IDs or names of the product categories that are eligible for the promotion. Ensure that the number of eligible product categories you want to specify doesn’t exceed the limit supported in your org.|Optional|60.0|
|`eligibleProducts`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|IDs or names of the products that are eligible for the promotion. Ensure that the number of eligible products you want to specify doesn’t exceed the number supported in your org.|Optional|60.0|
|`eligibleSegments`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|IDs or names of the Data Cloud segments whose members are eligible for the promotion. You must have the Marketing user permission to specify market segments. Specify either an eligible campaign, a list of eligible segments, or loyalty tiers in a request, but not all.|Optional|60.0|
|`productCatalog`|[Name And Id Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-name-and-id-input.md) []|ID or name of the product catalog that’s eligible for the promotion. This field can’t be updated.|Optional|60.0|

