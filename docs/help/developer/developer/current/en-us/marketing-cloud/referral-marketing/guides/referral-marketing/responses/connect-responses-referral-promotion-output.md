---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67882ee3fbe70befe9be5573295e50b22e935d4997aa1c2b06961560eac02d2c
title: Referral Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/responses/connect-responses-referral-promotion-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-referral-promotion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8486476ca39644396f653d48a4c54d7add723fe83f75849d9fe46611c3cb92d8
products:
  - Marketing
---

# Referral Promotion

Represents the output for Referral Promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isMemberPromotionEnrollementActive`|Boolean|Indicates whether the advocate's enrollment in the referral promotion active.|Small, 62.0|62.0|
|`memberId`|String|The ID of the advocate's Loyalty Program Member record.|Small, 62.0|62.0|
|`memberPromotionSummary`|[Referral Statistics []](connect-responses-referral-statistics-output.md)|The details of the referrals that the advocate has submitted for the promotion.|Small, 62.0|62.0|
|`memberReferralCode`|String|The referral code of the advocate.|Small, 62.0|62.0|
|`memberReferralUrl`|URL|The referral URL of the advocate.|Small, 62.0|62.0|
|`membershipNumber`|String|The unique referral program membership number of the advocate.|Small, 62.0|62.0|
|`programId`|String|The ID of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`programName`|String|The name of the referral promotion that the advocate is a part of.|Small, 62.0|62.0|
|`promotionCode`|String|The unique code of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionDescription`|String|The description of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionEndDate`|Date|The end date of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionId`|String|The ID of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionImageUrl`|URL|The image URL of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionName`|String|The name of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionPageUrl`|URL|The promotion page URL of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|
|`promotionStartDate`|Date|The start date of the referral promotion that the advocate is enrolled in.|Small, 62.0|62.0|

