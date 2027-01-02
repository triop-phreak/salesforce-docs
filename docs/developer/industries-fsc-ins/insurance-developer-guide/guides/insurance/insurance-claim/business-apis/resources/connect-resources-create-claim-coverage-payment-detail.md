---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cdeedbaa9e2471828446c94263a721fae14cad4a42dcee829faa2602bb3adb8
title: Claim Coverage Payment Detail (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-create-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed15b9f92f5fc17e1f4b0094a0caf96b290923b0c619fb92e4dda6f000ef285a
products:
  - Insurance
---

# Claim Coverage Payment Detail (POST)

Create a claim coverage payment detail record. This also generates the related records for the Insurance Policy Limit Tracking and Claim Coverage Payment Adjustment records if applicable.

## Resource

`{claimId}` and `{coverageId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/payment-details
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim for which the claim coverage payment detail record must be created.|Required|65.0|
|`coverageId`|String|ID of the coverage that applies to the claim.|Required|65.0|

## Request Body for POST


[Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-create-claim-cov-payment-detail-input-rep.md)

## Response Body for POST

[Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-create-claim-coverage-payment-detail.md)

