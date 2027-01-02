---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac6365a2b65a430d780aaab72e0ea84f9a470b2453236411be400119894fc02
title: Renew Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-renew-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-renew-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ef707655b415bb07c97d64a84a81339a909ec4abdef22ff138fedd6d70f3a61
products:
  - Insurance
---

# Renew Contract Action

Renew a group insurance contract by creating a new contract for the next term from a renewal quote, carrying forward the relevant contract details and line items.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/renewContract`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`insuranceContractRenewInputRepresentation`|Apex-defined|Required. An Apex `ConnectApi.InsuranceContractRenewalInputRepresentation` record that contains the renewal quote details to renew an insurance contract.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`insuranceContractRenewOutputRepresentation`|Apex-defined|An Apex `ConnectApi.InsuranceContractRenewalRepresentation` record that contains the result of the contract renewal operation, including the new contract ID.|

## Example

**POST**

This sample request is for the Renew Contract action.


```nolang
{
  "inputs": [
    {
      "insuranceContractRenewInputRepresentation": {
        "quoteId": "0Q0xx0000004CtoCAE",
        "renewalDate": "2026-03-11",
        "contractEndDate": "2027-03-11",
        "contractTerm": 12,
        "targetContractId": "800xx0000004C92AAE",
        "additionalFields": [
          {
            "entity": "Contract",
            "productPath": "Root",
            "fields": [
              {
                "key": "CustomerSignedTitle",
                "value": "Mr"
              }
            ]
          }
        ]
      }
    }
  ]
}
```

This sample response is for the Renew Contract action.


```nolang
[
  {
    "actionName": "renewContract",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "insuranceContractRenewOutputRepresentation": {
        "errors": [],
        "isSuccess": true,
        "message": "Contract renewed successfully from quote.",
        "contractId": "800xx0000004C92AAE"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

