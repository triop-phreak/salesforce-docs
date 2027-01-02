---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b460274bc4ecaed90b367656447f54a7fa2bde79548528f90a48c07a7cab496
title: Edit Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-edit-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-edit-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7506df8b71ef4003ae9946781e4b940a46bddf010f339b10826d202972377bb
products:
  - Insurance
---

# Edit Claim Coverage Payment Detail Action

Modify a claim coverage payment detail record.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/editClaimCvrPaymentDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`editClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex ConnectApi.EditClaimCvrPymtDtlInputRep record that contains details of the claim coverage payment detail to edit.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`editClaimCvrPymtDtlOutputRep`|Apex-defined|An Apex ConnectApi.EditClaimCvrPymtDtlOutputRep record that contains details of the claim coverage payment detail that’s edited.|

## Example

**POST**

This sample request is for the Edit Claim Coverage Payment Detail action.


```nolang
{
  "inputs": [
    {
      "editClaimCvrPymtDtlInputRep": {
        "claimId": "0Zkxx0000000001CAA",
        "claimCoverageId": "0kPxx0000000001CAA",
        "claimCoveragePaymentDetailId": "0l2xx0000000001CAA",
        "claimedAmount": 5000,
        "adjustedAmount": 5000,
        "recipientId": "001xx000003DGQyAAO",
        "name": "Rental Car Expense",
        "description": "Payment for 5 days of rental car usage",
        "limitUnitCount": 5,
        "status": "Draft",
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

This sample response is for the Edit Claim Coverage Payment Detail action.


```nolang
{
  "actionName": "editClaimCvrPaymentDetail",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "editClaimCvrPymtDtlOutputRep": {
      "isSuccess": true,
      "adjustedAmount": 200,
      "adjustedReason": "Deductible",
      "insPolicyLimitTrackingIds": [
        "1TExx0000004DUuGAM",
        "1TExx0000004DUvGAM"
      ],
      "errors": []
    }
  },
  "sortOrder": -1,
  "version": 1
}
```

