---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a4943c619f72742970fb33a7c5fc4509e174cba1851972cda4270368a46c733
title: Opt Out from a Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-optoutpromo.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-optoutpromo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07de37fe2554bb1eabf27b14e2fd1e27a0fa06e91c409b1dbc7be88b37d1833e
products:
  - Loyalty Management
---

# Opt Out from a Promotion

Opt out a loyalty program member from an available promotion.

## Resource to Opt Out of a Promotion by Using the Promotion ID


```java
unenroll(promotionId:for:version:devMode:)
```

## Signature


```java
public final func unenroll(
       promotionId: String,
       for membershipNumber: String,
       version: String = LoyaltyAPIVersion.defaultVersion,
       devMode: Bool = false) async throws
```

## Resource to Opt Out of a Promotion by Using the Promotion Name


```java
unenroll(promotionName:for:version:devMode:)
```

## Signature


```java
public final func unenroll(
       promotionName: String,
       for membershipNumber: String,
       version: String = LoyaltyAPIVersion.defaultVersion,
       devMode: Bool = false) async throws
```

## Input Parameters

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`devMode`|Boolean|Indicates whether the request is run in developer mode `(true)` or not `(false)`.|Optional|
|`membershipNumber`|String|Unique identifier of the member who wants to opt out of a promotion|Required|
|`promotionId`|String|ID of the promotion that the member wants to opt out of.|Required|
|`promotionName`|String|Name of the promotion that the member wants to opt out of.|Required|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Sample Output


```java
{
    "message" : null,
    "outputParameters" : {
        "outputParameters" : {
            "results" : [ {
                "LoyaltyProgramMbrPromotionId" : "1lpT100000000h4IAA"
            } ]
        }
    },
    "simulationDetails" : { },
    "status" : true
}

```

## Output Parameter

|Parameter|Type|Description|
|---------|----|-----------|
|`LoyaltyProgramMbrPromotionId`|String|The ID of the promotion that the member opts out of.|

