---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3270e46989816adefd277a65cd84734ae320ba74b17e3cb4b0b67499c50ab34
title: Claim Coverage Payment Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-create-claim-cov-payment-detail-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-create-claim-cov-payment-detail-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f2a08da21194bd4b944f39622c89c9f30f4130d668df02d88a950920bea68d
products:
  - Insurance
---

# Claim Coverage Payment Detail Input

Input representation for creating a claim coverage payment detail record.

## JSON Example


```nolang
{
  "claimedAmount": 1200.0,
  "recipientId": "001xx000003GN2rAAG",
  "coveragePaymentType": "Loss",
  "benefitName": "DentalCov",
  "description": "Dental cleaning and checkup.",
  "limitUnitCount": 1,
  "adjustedAmount": 1200.0,
  "additionalFields": {
    "State__c": "CA",
    "LOB__c": "Commercial"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional standard or custom fields that are used to create the claim coverage payment detail record.|Optional|65.0|
|`adjustedAmount`|Double|Amount deducted from the Posted Amount based on the respective attribute category.|Required when `coveragePaymentType` is `Loss`|65.0|
|`benefitName`|String|Name of the benefit that's associated with the product attribute's mapped scope as a sub-coverage.|Required when `coveragePaymentType` is `Loss`|65.0|
|`claimedAmount`|Double|Amount requested by the claimant when submitting the loss.|Required|65.0|
|`coveragePayment​Type`|String|Specifies the category of the payment. The value must be either Loss or Expense.<br/>Loss refers to the payment related to the policyholder's covered damages.<br/>Expense refers to costs associated with claim processing, such as vendor fees.|Required|65.0|
|`description`|String|Description of the claim coverage payment detail record.|Optional|65.0|
|`limitUnitCount`|Integer|Number of units for this claim coverage payment detail, such as the number of days for a rental car expense.<br/>The default value is 1.|Optional|65.0|
|`recipientId`|String|ID of the person or entity who will receive the payment, such as the policyholder, a third-party claimant, or a service vendor.|Optional|65.0|

