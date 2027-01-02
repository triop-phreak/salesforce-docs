---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0ef0f63fb3363be4c0abed23623a73fdc39fbcb998186a50861a9765f33b15
title: Promotion Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f37817af74a46eeffd6abe5bc9b855103a1ee44d3cbd6d51cc3eac1c461cd731
products:
  - Marketing
---

# Promotion Details

Output representation of the details of an eligible promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​PromotionFields`|Map\<String, Object>|Values of the promotion fields that are mapped in the context definition.|Big, 60.0|60.0|
|`couponDetails`|[Promotion Coupon Availability](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotioncouponavailability.md)|Provides the details of the coupon eligible for the recommended promotion or specifies the reason why there isn’t an eligible coupon for the promotion.|Big, 60.0|60.0|
|`currency​IsoCode`|String|Three-letter ISO 4217 code of the active monetary currency associated with the promotion.|Small, 60.0|60.0|
|`description`|String|The description of the promotion.|Big, 60.0|60.0|
|`display​Name`|String|Name of the eligible promotion.|Small, 60.0|60.0|
|`end​DateTime`|String|End date and time of the promotion.|Big, 60.0|60.0|
|`enrollment​Details`|[Enrollment Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/promotions/connect-responses-enrollment-detail.md)[]|Details of a customer’s enrollment in a promotion.|Big, 60.0|60.0|
|is​Automatic|Boolean|Indicates whether the promotion is automatically applied for eligible carts (`true`) or not (`false`). The default value is `false`.|Small, 63.0|63.0|
|`priorityNumber`|Integer|Number that determines the priority of the promotion in a list of eligible promotions. Multiple promotions can have the same priority number.|Small, 60.0|60.0|
|`promotion​Code`|String|Code of the eligible promotion.|Small, 60.0|60.0|
|`promotion​EligibleRules`|[Promotion Rules List](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-rules-list.md)[]|List of promotion rules that are eligible for the customer's cart.|Big, 60.0|60.0|
|`promotionId`|String|ID of the eligible promotion.|Big, 60.0|60.0|
|`promotionLimits`|[Promotion Limit](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-limit.md)[]|List of the promotion's cart level and cart item level limits.|Big, 60.0|60.0|
|`start​Date​Time`|String|Start date and time of the promotion.|Big, 60.0|60.0|
|`terms​And​Condition`|String|Terms and condition of the promotion.|Big, 60.0|60.0|

