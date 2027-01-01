---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d99230d5a495835b9140d3b451572615935b4d5751202222c8c4bd55d229e519
title: Input JSON and Output JSON for Updating Claim Recovery Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_input_json_and_output_json_for_updating_claim_recovery_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_updating_claim_recovery_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18b30a378489e34ec8ede5984df074bb3fa0b5b760b31b84dff26ba29570d04
description: Use InsClaimService:createUpdateClaimRecoveries to update claim recovery records when claims agents either accept recovery amounts, or accept recovery amounts and seek additional recovery.
products:
  - Insurance
release: "264"
---
# Input JSON and Output JSON for Updating Claim Recovery Records

Use `InsClaimService:createUpdateClaimRecoveries` to update claim recovery records when claims agents either accept recovery amounts, or accept recovery amounts and seek additional recovery.

## Input JSON for Updating Claim Recovery Records

In this example of input JSON, the insurance carrier accepts a $6,000 recovery amount and continues to pursue more. The status is `Accepted with Additional Pursuit`.

```json
{
  "claimRecoveries": [
   {
     "status": "Accepted with Additional Pursuit",
     "actualRecoveryAmount" : 6000,
     "id": "0t6xx000000004r"
   }
 ]
}
```

In this example, the insurance carrier accepts a $6,000 recovery amount without pursuing more. The status is `Accepted Recovery`.

```json
{
  "claimRecoveries": [
   {
     "status": "Accepted Recovery",
     "actualRecoveryAmount" : 6000,
     "id": "0t6xx000000004r"
   }
 ]
}
```

## Output JSON for Updating Claim Recovery Records

This example of output JSON shows an actual recovery amount and the `Accepted with Additional Pursuit` status.

```json
{
 "totalProcessedClaimRecoveries": 1,
 "totalClaimRecoveries": 1,
 "errors": [],
 "claimRecoveries": [
   {
     "additionalFields": {},
     "currencyIsoCode": "USD",
     "recoveredOnDate": "2022-07-18",
     "status": "Accepted with Additional Pursuit",
     "actualRecoveryAmount": "6000.0",
     "estimatedRecoveryAmount": "10000.0",
     "recoveryFromAccountId": "001RO000003sAqaYAE",
     "recoveryType": "Salvage",
     "claimCoverageId": "0kPxx0000000001",
     "claimId": "0Zkxx0000000001",
     "name": "Recovery for BMW & Truck Collision1",
     "id": "0t6xx000000004r"
   }
 ]
}
```