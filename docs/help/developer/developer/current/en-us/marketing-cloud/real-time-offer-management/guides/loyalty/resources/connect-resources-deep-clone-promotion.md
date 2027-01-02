---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c47a4c3cf70958ad2030e344fc300942ef293ed0c8174b02d66630abeb7deda2
title: Clone Promotion (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-deep-clone-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-deep-clone-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da23ed5aeb9ecaeb10e2eb919e260247b978456dbef8f98657f8d4a2bb36b20c
products:
  - Marketing
---

# Clone Promotion (POST)

Clone an existing promotion along with its associated records

## Resource


```nolang
/promotions/clone
```

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "sourcePromotionId": "0c8xx00000000WHAAY",
  "name": "ups clone 4",
  "startDateTime": "2024-01-08T00:00:00.000Z",
  "endDateTime": "2024-01-09T00:00:00.000Z",
  "promotionCode": "sdfgy543wsd",
  "doesReuseEngagementAttributes":"true",
  "additionalFieldValues": {
    "additionalFieldValuesMap": {
      "Description": "test ups clone"
    }
  },
  "relatedRecords": {
    "relatedRecordsList": [
      {
        "relatedObjectApiName": "PromotionChannel",
        "relatedObjectPromotionFieldName": "PromotionId"
      },
      {
       "relatedObjectApiName": "PromotionLoyaltyPtnrProdt",
        "relatedObjectPromotionFieldName": "PromotionId"
      },
        {
       "relatedObjectApiName": "PromotionMarketSegment",
        "relatedObjectPromotionFieldName": "PromotionId"
      },
      {
        "relatedObjectApiName": "PromotionProduct",
        "relatedObjectPromotionFieldName": "PromotionId"
      },
      {
        "relatedObjectApiName": "PromotionProductCategory",
        "relatedObjectPromotionFieldName": "PromotionId"
      },
      {
        "relatedObjectApiName": "PromotionLimit",
        "relatedObjectPromotionFieldName": "PromotionId"
      }
    ]
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​FieldValues`|Map\<String, String>|Details of the promotion's additional fields.|Optional|61.0|
|`does​Reuse​Engagement​Attributes`|Boolean|Indicates whether the new promotion uses the engagement attributes created for the source promotion to track customers' promotion usage (`true`) or not (`false`). Engagement reuse can result in shared limits.|Optional|61.0|
|`endDateTime`|String|End date and time of the new promotion.|Required|61.0|
|`name`|String|Name of the new promotion.|Required|61.0|
|`promotionCode`|String|Code of the new promotion.|Optional|61.0|
|`relatedRecords`|[Related Promotion Records Input []](../requests/connect-requests-related-promotion-records-input.md)|Related record for the source promotion that have to be created for the new promotion.|Optional|61.0|
|`source​PromotionId`|String|ID of the promotion that's cloned.|Required|61.0|
|`startDateTime`|String|Start date and time of the new promotion.|Required|61.0|

## Response Body for POST

[Clone Promotion](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-deep-clone-promotion.md)

