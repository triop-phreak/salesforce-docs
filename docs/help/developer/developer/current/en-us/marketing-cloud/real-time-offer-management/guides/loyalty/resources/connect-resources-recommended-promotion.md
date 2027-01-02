---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a79eed6cff3f8d89a356ce4c940907970238cf37b8726c412910137f670fac9e
title: Promotion Recommendations (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-recommended-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-recommended-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93d772fa3c6f77f31cd8516b6a77fc7359586311e2ba26027b1164920f94fe8b
products:
  - Marketing
---

# Promotion Recommendations (POST)

Retrieve the list of promotions recommended for a customer or a loyalty program member based on the product and personalization point.

## Resource


```nolang
/promotions/recommendation/product-promotion
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/promotions/recommendation/product-promotion?count=3&promotionsPerProductLimit=4
```

## Available Version

64.0

## HTTP Methods

POST

## Query Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`count`|Integer|The maximum number of promotion recommendations to retrieve.|Optional|64.0|
|`promotions​PerProduct​Limit`|Integer|The maximum number of promotions that can be recommended for a product. (Note: The count supersedes the limit, suggesting that in case we put a limit of 3 for each product but it doesn't fullfill the count, it will display more promotions which depends on the count parameter)|Optional|64.0|

## Request Body for POST


```nolang
{
  "personalizationPoint": "string",
  "dataspace": "string",
  "membershipNumber": "string",
  "loyaltyProgramId": "string",
  "loyaltyProgramMemberId": "string",
  "individualId": "string",
  "eligibleChannel": {
    "channel": {
      "id": "string",
      "name": "string"
    },
    "retailStore": {
      "id": "string",
      "name": "string"
    }
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dataspace`|String|The data space that defines the boundary of a personalization context. This API currently only works with your Data Cloud instance's default data space.|Required|64.0|
|`eligible​Channel`|[Channel Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/requests/connect-requests-channel-inpu.md)|The details of a channel for which to retrieve eligible promotions.|Optional|64.0|
|`individual​Id`|String|The ID of the of the individual for whom to retrieve recommended promotions. Optional if membership number or loyalty program member ID is provided.|Optional if membership number or loyalty program member ID is provided.|64.0|
|`loyalty​ProgramId`|String|The loyalty program that the loyalty program member belongs to. The loyalty program ID is required when membership number is specified.|Required when membership number is specified.|64.0|
|`loyalty​Program​MemberId`|String|The ID of the of the loyalty program member for whom to retrieve recommended promotions. Optional if membership number or contact ID is provided.|Optional if membership number or contact ID is provided.|64.0|
|`membership​Number`|String|The membership number of the loyalty program member for whom to retrieve recommended promotions.|Optional|64.0|
|`personalization​Point`|String|The API name of the personalization point. A personalization point is a connection between data, profile data, personalization type, and schema, used to deliver personalized content to customers.|Required|64.0|

## Response Body for POST

[Promotion Recommendations](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-promotion-recommendation.md)

