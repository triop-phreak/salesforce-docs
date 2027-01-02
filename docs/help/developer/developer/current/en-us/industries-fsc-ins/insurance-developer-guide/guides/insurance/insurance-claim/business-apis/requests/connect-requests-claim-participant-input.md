---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea15e141e42a35e9c441e17ff8fd06138f0650522085e5a33b2d5adb1f927850
title: Claim Participant Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-claim-participant-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-participant-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e13a861cde0832796339aeee2c4521af022984ea5124e9c9054277373701ba50
products:
  - Insurance
---

# Claim Participant Input

Input representation for a claim participant.

## JSON Example


```nolang

 [
  {
    "instanceKey": "participant_driver_01",
    "contactId": "003xx000003DGQyAAO",
    "accountId": "001xx000003DGQyAAO",
    "insurancePolicyParticipantId": "0pPxx000000001qEAA",
    "isInjured": false,
    "roles": {
      "list": [
        "Driver",
        "Claimant"
      ]
    },
    "additionalFields": {
      "StatementTaken": true
    },
    "action": "update"
  }
]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|Account ID of the claim participant.|Optional|65.0|
|`action`|String|Action to perform on the participant record, such as create, update, or delete.<br/>Supported only for Claims (PATCH) requests that add, update, or remove a claim participant.|Required to update claim participant|65.0|
|`additional​Fields`|Object|Additional standard or custom fields to add details for the claim participant.|Optional|65.0|
|`contactId`|String|Contact ID of the claim participant.|Optional|65.0|
|`instanceKey`|String|Unique identifier for the participant.|Optional|65.0|
|`insurancePolicy​ParticipantId`|String|ID of the insurance policy participant that's related to the claim.|Optional|65.0|
|`isInjured`|String|Specifies if the participant is injured or not.|Optional|65.0|
|`roles`|String[]|Roles of the claim participant.|Required|65.0|

