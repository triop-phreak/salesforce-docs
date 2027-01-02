---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d81e817292392ec501fea4eaf026e0a68592c20e9f31ad7bc307bf1e3dfb260
title: Member Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-getmemberbenefits.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-getmemberbenefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a23f6e60c396dc50780fe08abf10c2a0acc8b5266d6213bdc2f7257f45aa7340
products:
  - Loyalty Management
---

# Member Benefits

Retrieve a list of benefits for a member, while asynchronously requesting data from the Member Benefits API.

## Resource


```java
getMemberBenefits(for:version:devMode:)
```

## Signature


```java
public func getMemberBenefits(
    for memberId: String,
    version: String = LoyaltyAPIVersion.defaultVersion,
    devMode: Bool = false) async throws -> [BenefitModel]
```

## Input Parameters

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`devMode`|Boolean|Indicates whether the request is run in developer mode `(true)` or not `(false)`.|Optional|
|`memberId`|String|Identifier of the member whose benefits are being retrieved.|Required|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Return Value

A BenefitModel instance of type:


```java
public struct BenefitModel : Identifiable, Codable

```

## Sample Output


```java
{
    "memberBenefits": [
        {
            "benefitId": "0ji4x0000008REdAAM",
            "benefitName": "Extended Returns (7 Days)",
            "benefitTypeId": "0jh4x0000008REQAA2",
            "benefitTypeName": "Extended Returns",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        },
        {
            "benefitId": "0ji4x0000008REjAAM",
            "benefitName": "Standard Support",
            "benefitTypeId": "0jh4x0000008REXAA2",
            "benefitTypeName": "Customer Support",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        },
        {
            "benefitId": "0ji4x0000008REeAAM",
            "benefitName": "Free Subscription",
            "benefitTypeId": "0jh4x0000008REXAA2",
            "benefitTypeName": "Free Subscription",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        },
        {
            "benefitId": "0ji4x0000008REZAA2",
            "benefitName": "Free Shipping",
            "benefitTypeId": "0jh4x0000008REQAA2",
            "benefitTypeName": "Free Shipping",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        },
        {
            "benefitId": "0ji4x0000008REiAAM",
            "benefitName": "Tier Exclusive Offer",
            "benefitTypeId": "0jh4x0000008REXAA2",
            "benefitTypeName": "Tier Exclusive Offer",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        },
        {
            "benefitId": "0ji4x0000008REfAAM",
            "benefitName": "Complimentry Voouchers",
            "benefitTypeId": "0jh4x0000008REQAA2",
            "benefitTypeName": "Complimentry Voouchers",
            "createdRecordId": null,
            "createdRecordName": null,
            "endDate": null,
            "isActive": true,
            "memberBenefitStatus": null,
            "startDate": null
        }
    ]
}

```

## Output Parameters

|Parameter|Type|Description|
|---------|----|-----------|
|`benefitId`|String|The ID of the benefit available for the member.|
|`benefitName`|String|The name of the benefit available for the member.|
|`benefitTypeId`|String|The ID of the associated benefit type record.|
|`benefitTypeName`|String|The name of the associated benefit type.|
|`createdRecordId`|String|The ID of the record created during benefit assignment.|
|`createdRecordName`|String|The display name of the record created during benefit assignment.|
|`description`|String|The description of the benefit available to a loyalty program member.|
|`endDate`|String|The date the benefit expires.|
|`isActive`|Boolean|Indicates whether the benefit is active (`true`) or not (`false`).|
|`memberBenefitStatus`|String|The status of the benefit available for the member.|
|`startDate`|String|The date from when the benefit applies to a member.|

