---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c80e4d81a752494d68ee686acbc1bfaec568eccc8c5e23eae678521bb3f066b
title: Calculate Adjustments Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-calculate-adjustments-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-calculate-adjustments-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b55c672c68340faa1839c4d0b5f3a891ccd5d1cde0cb3cc8ed99c0b33dcba6a
products:
  - Insurance
---

# Calculate Adjustments Input

Input representation for calculating adjustments for the claim loss item.

## JSON Example


```nolang
{
  "additionalFields": {
    "LimitUnitOfMeasure": "Visits",
    "LimitUnitCount": 2,
    "Network_Type__c": "Car Rental Network",
    "Claimant_Phone__c": "123456789",
    "Claimant_Email__c": "test@email.com",
    "Discount_Percent__c": 50,
    "EditedDateTime__c": "2026-03-25T11:50:00.000Z",
    "IsPaid__c": false
  },
  "benefitName": "Car Rental",
  "claimedAmount": 1500
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|String|Additional standard or custom fields to calculate the adjusted amount for a loss item.|Optional|67.0|
|`benefitName`|String|Name of the specific benefit or sub-coverage that's associated with the coverage, as defined in the product attribute mapping.|Optional|66.0|
|`claimedAmount`|Double|Amount requested by the claimant when submitting the loss.|Required|65.0|

