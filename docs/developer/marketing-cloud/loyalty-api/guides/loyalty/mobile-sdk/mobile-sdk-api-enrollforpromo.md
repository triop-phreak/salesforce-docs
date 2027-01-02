---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a514b34522122ee56d5a396b2dd123b9c8c77b36c2ef7134fa5c69d84a0dd80
title: Enroll for Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-enrollforpromo.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-enrollforpromo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 945389b76efc8d4c8532b02db4b78dbdc144ac1ab4f2c7662ab4cdab1e37c064
products:
  - Loyalty Management
---

# Enroll for Promotions

Enroll loyalty program member to a promotion, while asynchronously sending data to the Enroll for Promotions API.

## Resource


```java
enrollIn(promotion:for:version:)
```

## Signature


```java
public func enrollIn(
    promotionName: String,
    membershipNumber: String,
    version: String = LoyaltyAPIVersion.defaultVersion) async throws
```

## Input Parameters

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`promotionName`|String|Name of the promotion that the member wants to enroll into.|Required|
|`membershipNumber`|String|Unique identifier of the member.|Required|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Sample Output


```java
{
    "message": null,
    "outputParameters": {
        "outputParameters": {
            "results": [
                {
                    "MemberId": "1lp4x00000002ffAAA"
                }
            ]
        }
    },
    "simulationDetails": {},
    "status": true
}


```

## Output Parameter

|Parameter|Type|Description|
|---------|----|-----------|
|`memberId`|String|The ID of the member enrolled for the promotion.|

