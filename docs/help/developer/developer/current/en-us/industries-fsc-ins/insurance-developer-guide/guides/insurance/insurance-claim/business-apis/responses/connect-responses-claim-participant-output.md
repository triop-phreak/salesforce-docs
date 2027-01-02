---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e429339e79d544e61482b71f6c8abe1d8f5ad5c236a939f8292faeebee96b049
title: Claim Participant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-participant-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-participant-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 117c04e64854a5e4eb83593be85007d0373e760269e89bb0414777df88ffce82
products:
  - Insurance
---

# Claim Participant

Output representation for the details of a claim participant.

## JSON Example


```nolang

  "participants": [
    {
      "id": "0kaxx000000001dEAA",
      "instanceKey": "participant_driver_1",
      "accountId": "001xx000003DGQyAAO",
      "contactId": "003xx000003DGQyAAO",
      "insurancePolicyParticipantId": "0pPxx000000001qEAA",
      "roles": [
        "Driver",
        "Claimant"
      ]
    }
  ]
```

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`accountId`|String|Account ID of the claim participant.|Big, 65.0|65.0|
|`contactId`|String|Contact ID of the claim participant.|Big, 65.0|65.0|
|`id`|String|ID of the claim participant.|Big, 65.0|65.0|
|`instanceKey`|String|Instance key of the claim participant.|Big, 65.0|65.0|
|`insurance​Policy​ParticipantId`|String|ID of the insurance policy participant that's related to the claim.|Big, 65.0|65.0|
|`roles`|String[]|Roles of the claim participant.|Small, 65.0|65.0|

