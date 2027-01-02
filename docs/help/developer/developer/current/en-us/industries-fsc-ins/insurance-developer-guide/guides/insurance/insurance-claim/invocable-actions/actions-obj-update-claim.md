---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20659f97f55be56bed933e5c7f821d80bd89277ae18933e2aa585bf3b431d74f
title: Update Claim Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-update-claim.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-update-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 553142032c6ccd2687812b3062fa3e6319d63510a382f632c281533fe371c91c
products:
  - Insurance
---

# Update Claim Action

Update a claim.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/updateClaim`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`updateClaimInputRepresentation`|Apex-defined|Required. An Apex [ConnectApi.UpdateClaimInputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-update-claim.md) record that contains the details of the claim to be updated.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`claimId`|string|ID of the claim that's updated.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "updateClaimInputRepresentation": {
        "calimId": "0Z1S70000004oVfIAI",
        "name": "Claim for Auto Accident",
        "lossDate": "2025-09-15",
        "claimType": "Auto",
        "claimReason": "Rear-end collision",
        "claimReasonType": "Accident",
        "lossType": "Accident",
        "insurancePolicyId": "0YTx0000000001qEAA",
        "accountId": "001xx000003DGQyAAO",
        "expenseReserveAmount": 750.50,
        "expenseReserveAdjustmentReason": "Initial expense reserve",
        "lossReserveAmount": 5000.00,
        "lossReserveAdjustmentReason": "Initial loss reserve",
        "additionalFields": {
          "key": "RepairShop",
          "value": "NY"
        },
        "attributes": [
          {
            "apiName": "WeatherConditions",
            "value": "Clear and Sunny"
          },
          {
            "apiName": "NumberOfVehicles",
            "value": "2"
          }
        ],
        "items": [
          {
            "instanceKey": "item_vehicle_damage_01",
            "name": "Damaged Rear Bumper and Trunk",
            "productCode": "AUTO-SEDAN-2023",
            "category": "Auto Physical Damage",
            "insuredItemId": "02ixx0000004l5sAAA",
            "insurancePolicyCoverageId": "0cvxx000000AbCdEfG",
            "attributes": [
              {
                "apiName": "DamageSeverity",
                "value": "Moderate"
              }
            ],
            "additionalFields": {
              "RepairEstimate": 2750
            },
            "relatedObjects": [
              {
                "relatedRecordId": "001xx000003DGQzAAP",
                "relatedRecordObjName": "Account"
              }
            ],
            "participantInstanceKey": "participant_driver_01",
            "action": "update"
          }
        ],
        "participants": [
          {
            "instanceKey": "participant_driver_01",
            "contactId": "003xx000003DGQyAAO",
            "accountId": "001xx000003DGQyAAO",
            "insurancePolicyParticipantId": "0pPxx000000001qEAA",
            "isInjured": false,
            "roles": [
              "Driver",
              "Claimant"
            ],
            "additionalFields": {
              "key": "StatementTaken",
              "value": true
            },
            "action": "update"
          }
        ]
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "createClaim",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "claimId": "0Z1S70000004oVfIAI"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

