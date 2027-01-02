---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf814c094d5dd24bf88f63b5d3612671ef605747a99e47fbfe373220f90cedf0
title: Create Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-create-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-create-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4842ef2f937257415e467e13a5125424fa4a12be4054cd48f797ce6b2b5c7442
products:
  - Insurance
---

# Create Claim Coverage Payment Detail Action

Create a claim coverage payment detail record.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createClaimCvrPaymentDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`createClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex `ConnectApi.CreateClaimCvrPymtDtlInputRep` record that contains the details to create the claim coverage payment detail record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`createClaimCvrPymtDtlOutputRep`|Apex-defined|An Apex `ConnectApi.CreateClaimCvrPymtDtlOutputRep` record that contains the details of the claim coverage payment detail record ‌and the generated data for the insurance policy limit tracking and claim coverage payment adjustment records.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "createClaimCvrPymtDtlInputRep": {
        "claimId": "0Zkxx000000001dEAA",
        "claimCoverageId": "0kPxx000000002fEAA",
        "claimedAmount": 1200,
        "recipientId": "001xx000003GN2rAAG",
        "coveragePaymentType": "Loss",
        "benefitName": "DentalCov",
        "description": "Dental cleaning and checkup.",
        "limitUnitCount": 1,
        "adjustedAmount": 1200,
        "additionalFields": [
          {
            "key": "State",
            "value": "CA"
          },
          {
            "key": "LOB__c",
            "value": "Commercial"
          }
        ]
      }
    }
  ]
}
```

Sample Response


```nolang
{
  "actionName": "createClaimCvrPaymentDetail",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "createClaimCvrPymtDtlOutputRep": {
      "adjustedAmount": 200,
      "adjustedReason": "Deductible",
      "paymentDetailId": "0lDxx0000004CUmEAM",
      "insPolicyLimitTrackingIds": [
        "1TExx0000004DUuGAM",
        "1TExx0000004DUvGAM"
      ]
    }
  },
  "sortOrder": -1,
  "version": 1
}
```

