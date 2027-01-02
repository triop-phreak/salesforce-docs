---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e9cfebfd5c7e44b1e6593417e1cea8f046bd6b88f3ccbd5e9c3d97a7e89d3a
title: Claim Coverage Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-create-claim-coverage-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-create-claim-coverage-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7427da4d5c49986c590d17c3d4f4454b32f683bfb37e014f31386f862755a3c5
products:
  - Insurance
---

# Claim Coverage Input

Input representation for creating a claim coverage.

## JSON Example


```nolang
{
  "claimParticipantId": "0kaxx000000001dEAA",
  "claimItemId": "0koxx000000001dEAA",
  "insurancePolicyAssetId": "02ixx0000004l5sAAA",
  "insurancePolicyCoverageId": "0cvxx000000AbCdEfG",
  "reserveProcessingMode": "Manual",
  "currencyIsoCode": "USD",
  "lossReserveAmount": 5000.00,
  "expenseReserveAmount": 750.50,
  "additionalFields": {
    "RequireInspection": true,
    "CoverageSubtype": "Collision-Standard"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional standard or custom fields to create or update the record.|Optional|65.0|
|`claimItemId`|String|ID of the claim item.|Required|65.0|
|`claim​Participant​Id`|String|ID of the claim participant that's associated with the claim coverage.|Required|65.0|
|`currency​IsoCode`|String|Currency ISO code for reserve adjustments.|Optional|65.0|
|`expenseReserve​Amount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`insurancePolicy​AssetId`|String|ID of the asset covered by the insurance policy that's associated with the claim coverage.|Optional|65.0|
|`insurancePolicy​CoverageId`|String|ID of the insurance policy coverage.|Optional|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|
|`name`|String|Name of the claim coverage.|Optional|65.0|
|`reserve​ProcessingMode`|String|Specifies how financial reserves are managed when a claim coverage is created.<br/>The default value is `CoverageReserve`.|Optional|65.0|

