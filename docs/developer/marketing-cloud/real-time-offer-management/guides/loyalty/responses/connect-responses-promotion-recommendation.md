---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cde9c002a7ffa7f29b4128a9b1a4c4be4f90f4b275874b746e8b272174d3f37
title: Promotion Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-recommendation.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfb82fa0fd682b7819c7e02277af491807196c73e2e0e58017d3c901f5e5c028
products:
  - Marketing
---

# Promotion Recommendations

The count and list of promotions recommended for the member or customer.

## JSON Example


```nolang
{
  "recommendationCount": 0,
  "personalizationId": "string",
  "recommendationList": [
    {
      "rank": 0,
      "promotionDetails": {
        "id": "string",
        "promotionCode": "string",
        "name": "string",
        "description": "string",
        "displayName": "string",
        "productDetails": {
          "personalizationContentId": "string",
          "name": "string",
          "id": "string",
          "sku": "string",
          "productImageUrl": "string"
        },
        "priority": 0,
        "currencyIsoCode": "string",
        "coupon": {
          "couponAvailabilityMessage": "string",
          "couponDetails": {
            "couponCode": "string",
            "startDateTime": "2025-03-06",
            "endDateTime": "2025-03-06",
            "status": "string"
          }
        },
        "isAutomatic": true,
        "startDateTime": "2025-03-06",
        "endDateTime": "2025-03-06",
        "promotionPageUrl": "string",
        "imageUrl": "string",
        "isEnrollmentRequired": true,
        "isEnrolled": true,
        "termsAndCondition": "string"
      }
    }
  ],
  "loyaltyProgramName": "string",
  "membershipNumber": "string",
  "loyaltyProgramMemberId": "string"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`loyalty​Program​MemberId`|String|Enter the Loyalty Program member ID.|Big, 64.0|64.0|
|`loyalty​Program​Name`|String|Enter the name of the loyalty program.|Big, 64.0|64.0|
|`membership​Number`|String|Enter the membership number.|Big, 64.0|64.0|
|`personalization​Id`|String|Enter the response ID of the product recommendations.|Big, 64.0|64.0|
|`recommendation​Count`|Integer|Enter the number of promotion recommendations provided.|Big, 64.0|64.0|
|`recommendation​List`|[Recommendation Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-recommendation-detail.md)|Enter the list of recommended promotions.|Big, 64.0|64.0|

