---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c753ece1f0bd6d461b2f26db5c69213ccebc185cfebb0f8d33363690615c0182
title: Input JSON and Output JSON for Claim Recovery with Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_input_json_and_output_json_for_claim_recovery_with_multiple_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_input_json_and_output_json_for_claim_recovery_with_multiple_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2255fc7e6b2ef78699134f10f6a8fb58cde9f0bf5ab26873d9dbaf27f215e82a
description: Use InsClaimService:createUpdateClaimRecoveries to track claim recovery in organizations that use multiple currencies.
products:
  - Insurance
release: "264"
---
# Input JSON and Output JSON for Claim Recovery with Multiple Currencies

Use `InsClaimService:createUpdateClaimRecoveries` to track claim recovery in organizations that use multiple currencies.

## Input JSON for Claim Recovery with Multiple Currencies

This example of input JSON creates a Claim Recovery record that includes `currencyIsoCode`. In cases where agents seek additional recovery amounts, the new Claim Recovery record created for the additional pursuit uses the currency of the parent Claim Recovery record by default.

```json
{
  "claimRecoveries": [
    {
      "status": "Accepted Recovery",
      "recoveryType": "Salvage",
      "estimatedRecoveryAmount": 1000,
      "actualRecoveryAmount": 900,
      "recoveryFromAccountId": "001RO000003sAqaYAE",
      "claimCoverageId": "0kPRO00000001mG",
      "claimId": "0ZkRO00000005YJ",
      "name": "Recovery1",
      "currencyIsoCode": "USD"
    }
  ]
}
```

## Output JSON for Claim Recovery with Multiple Currencies

This example of output JSON creates a Claim Recovery record that includes `currencyIsoCode`.

```json
{
  "totalProcessedClaimRecoveries": 1,
  "totalClaimRecoveries": 1,
  "errors": [

  ],
  "claimRecoveries": [
    {
      "additionalFields": {

      },
      "currencyIsoCode": "USD",
      "recoveredOnDate": "2022-07-18",
      "status": "Accepted Recovery",
      "actualRecoveryAmount": "900.0",
      "estimatedRecoveryAmount": "1000.0",
      "recoveryType": "Salvage",
      "recoveryFromAccountId": "001RO000003sAqaYAE",
      "claimCoverageId": "0kPRO00000001mG",
      "claimId": "0ZkRO00000005YJ",
      "name": "Recovery1",
      "id": "0t6xx0000000001AAA"
    }
  ]
}
```