---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afa0b7f8b365d03127460b517715e5b7675fd496d564527f1acdf939b1bb45a6
title: Input JSON and Output JSON for Creating Claim Recovery Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_input_json_and_output_json_for_creating_claim_recovery_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_creating_claim_recovery_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc6ee675cc6cee7659c1263d4da20d27f988eb83f66417ac56a7883b33a86a2
description: Use InsClaimService:createUpdateClaimRecoveries to create claim recovery records when claims agents pursue recovery amounts.
products:
  - Insurance
release: "264"
---
# Input JSON and Output JSON for Creating Claim Recovery Records

Use `InsClaimService:createUpdateClaimRecoveries` to create claim recovery records when claims agents pursue recovery amounts.

## Input JSON for Creating Claim Recovery Records

In this example of input JSON, a claims agent pursues a $10,000 recovery amount.

```json
{
  "claimRecoveries": [
   {
     "status": "Pursued",
     "recoveryType": "Salvage",
     "estimatedRecoveryAmount": 10000,
     "recoveryFromAccountId" : "001RO000003sAqaYAE",
     "claimCoverageId": "0kPxx0000000001",
     "claimId": "0Zkxx0000000001",
     "name": "Recovery for BMW & Truck Collision1"
   }
 ]
}
```

## Output JSON for Creating Claim Recovery Records

In this example of output JSON, the service creates a Claim Recovery record with an ID of `t6xx000000004r`.

```json
{
 "totalProcessedClaimRecoveries": 1,
 "totalClaimRecoveries": 1,
 "errors": [],
 "claimRecoveries": [
   {
     "additionalFields": {},
     "claimCoverageId": "0kPxx0000000001",
     "claimId": "0Zkxx0000000001",
     "name": "Recovery for BMW & Truck Collision1",
     "id": "0t6xx000000004r"
   }
 ]
}
```