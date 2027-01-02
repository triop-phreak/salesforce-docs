---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb97b6e56e48e11cf6525b1578bb1840086d8f5c3993a91d060c0599fcbd8d98
title: Calculate Adjustments Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-calculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-calculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42b2ba13b6a13a88a7fdd54d1ba5cbcb08f637586c403d38dcb491b38038395d
products:
  - Insurance
---

# Calculate Adjustments Action

Calculate the adjusted amount for a loss item and generate data for insurance policy limit tracking and claim coverage payment adjustment records.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/calculateAdjustments`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`calculateAdjustmentsInputRep`|Apex-defined|Required. An Apex ConnectApi.CalculateAdjustmentsInputRep record that contains the details of the claim to calculate the adjusted amount for a loss item.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`calculateAdjustmentsOutputRep`|Apex-defined|An Apex [ConnectApi.CalculateAdjustmentsRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-calculate-adjustments.md) record that contains the details of the adjustments for the claim loss items.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "calculateAdjustmentsInputRep": {
        "claimId": "0ZkSB0000000tqv0AA",
        "claimCoverageId": "0kPSB000000G72L2AS",
        "claimedAmount": "1000",
        "additionalFields": {
          "LimitUnitOfMeasure": "Visits",
          "LimitUnitCount": 2,
          "Discount_Percent__c": 50,
          "EditedDateTime__c": "2026-03-25T11:50:00.000Z",
          "IsPaid__c": false
        }
      }
    }
  ]
}
```

Sample Response


```nolang
{
  "actionName": "calculateAdjustments",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "calculateAdjustmentsOutputRep": {
      "adjustedAmount": 1250.00,
      "adjustmentReason": "Deductible applied."
      "claimCovPaymentAdjustments": [
        {
          "adjustedAmount": 250.00,
          "adjustmentReason": "Deductible"
        }
      ],
      "insPolicyLimitTrackings": [
        {
          "policyLimitId": "0lYx00000004CvQEAU",
          "category": "Per-Incident Limit",
          "remainingAmount": 4750.00
        }
      ]
    }
  },
  "sortOrder": -1,
  "version": 1
}
```

