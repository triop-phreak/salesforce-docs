---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c7ca6be86d3d2421f8dbc4c9c51a07f07c777ca041752dd279bf2ad7e29217f
title: Recalculate Adjustments Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-recalculate-adjustments-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-recalculate-adjustments-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04dad7313e1b1d73a54b587e02c30e59d0d0c8a546d6df117d362eae4def8a28
products:
  - Insurance
---

# Recalculate Adjustments Input

Input representation for recalculating the adjustments for existing payment details.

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
  "claimedAmount": 1200,
  "paymentDetailId": "0l2xx0000000001CAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|String|Additional standard or custom fields to recalculate the adjusted amount for an existing payment detail record.|Optional|67.0|
|`claimedAmount`|Double|Amount requested by the claimant when submitting the loss.|Optional|66.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail for recalculating adjustments.|Optional|66.0|

