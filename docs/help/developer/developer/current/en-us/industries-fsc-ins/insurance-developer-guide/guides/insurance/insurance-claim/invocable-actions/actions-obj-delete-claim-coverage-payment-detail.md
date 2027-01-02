---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371ad04dc770bbefb0dde7634583e01fc733018e21e2c780e8c2301b6c8d5a28
title: Delete Claim Coverage Payment Detail Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-delete-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-delete-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 722893f25888189c77658d6ddd9dbfcf7868e3c00eb554681a8276de02ffc756
products:
  - Insurance
---

# Delete Claim Coverage Payment Detail Action

Remove unpaid claim coverage payment details by updating the status of the claim coverage payment detail record to Deleted.

When the `coveragePaymentType` is Loss, this action reverses the insurance policy limit tracking data to roll back consumption. This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/deleteClaimCvrPaymentDetail`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`deleteClaimCvrPymtDtlInputRep`|Apex-defined|Required. An Apex [ConnectApi.DeleteClaimCvrPymtDtlInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-delete-claim-cvr-pymt-dtl-input-re.md) record that contains the details of the claim coverage payment detail record to be marked for deletion by updating the status.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`paymentDetailId`|string|ID of the payment detail record that's deleted.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "deleteClaimCvrPymtDtlInputRep": {
        "claimId": "0Zkxx000000001dEAA",
        "coverageId": "0kPxx000000002fEAA",
        "paymentDetailId": "5pdS70000004oVfIAI"
      }
    }
  ]
}
```

Sample Response


```nolang
[
    {
    "actionName": "deleteClaimCvrPaymentDetail",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
    "paymentDetailId": "5pdS70000004oVfIAI"
    },
    "sortOrder": -1,
    "version": 1
    }
    ]
```

