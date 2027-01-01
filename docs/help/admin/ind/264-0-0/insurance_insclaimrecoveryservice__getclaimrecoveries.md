---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79383415e1f178237c4b8231bd803d60fecd19afe43bfa6d6b84b51cd5da67a4
title: InsClaimService:getClaimRecoveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimrecoveryservice__getclaimrecoveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getclaimrecoveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 163e65395b86c1feed17968e8dd4a4408bcd7279bef3f7bfc1031e2cf0e8cdf7
description: Use this service to get a list of claim recoveries for a claim.
products:
  - Insurance
release: "264"
---
# InsClaimService:getClaimRecoveries

Use this service to get a list of claim recoveries for a claim.

**Class**:`InsClaimService`

**Method**:`getClaimRecoveries`

**Works with**: Salesforce FSC ClaimRecovery object

## How It Works

The service:

1. Takes a `claimId` as input.
2. Returns a count of records processed (`totalProcessedClaimRecoveries`), a count of records returned (`totalClaimRecoveries`), errors, and a node with claim recovery fields and values.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d414737e96">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d414737e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d414737e96 ">
              <p style="margin-bottom:0;">
                <code> inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d414737e102 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The name of the node to pass as input JSON, for example <code>recoveryOptions</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d414737e96 ">
              <p style="margin-bottom:0;">
                <code> claimNumber</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d414737e102 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The claim associated with the claim recoveries.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's a sample of input JSON. In this example, the service gets a list of claim recoveries for a claim with an ID of `0Zkxx0000000001CAA`.

```json
{
 "recoveryOptions": [
   {
     "claimId": "0Zkxx0000000001CAA"
   }
 ]
}
```

## Output JSON

Output shows all the Claim Recovery records created for a particular claim. Output includes either a single record or multiple records based on the number of Claim Recovery records per claim.

Here's a sample of output JSON for a claim with one Claim Recovery record.

```json
{
 "totalProcessedClaimRecoveries": 1,
 "totalClaimRecoveries": 1,
 "errors": [],
 "claimRecoveries": [
   {
     "additionalFields": {},
     "recoveredOnDate": "2022-07-18",
     "status": "Accepted Recovery",
     "actualRecoveryAmount": "3500.0",
     "estimatedRecoveryAmount": "4500.0",
     "recoveryFromAccountId": "001xx000003GZwVAAW",
     "recoveryType": "Salvage",
     "claimCoverageId": "0kPxx0000000001EAA",
     "claimId": "0Zkxx0000000001CAA",
     "name": "Claim Recovery One",
     "id": "0t6xx0000000001AAA"
   }
 ],
 "errorCode": "INVOKE-200",
 "error": "OK"
}
```