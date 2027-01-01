---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46e4bc3ba9a2576a832c275fa4247b5a402898c1ca00ac4ce50d32794e91d012
title: InsClaimRecoveryService:getRecoveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimrecoveryservice__getrecoveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getrecoveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b14329a41d9f1b4f57cab3c11b6bb139e8619689e67475e2c21e48af695b346
description: Use this service to get a list of claim recoveries (InsuranceClaimRecovery__c) based on a specified claim Id or claim number.
products:
  - Insurance
release: "264"
---
# InsClaimRecoveryService:getRecoveries

Use this service to get a list of claim recoveries (**InsuranceClaimRecovery\_\_c**) based on a specified claim Id or claim number.

Class: `InsClaimRecoveryService`

Method: `getRecoveries`

Works with: Vlocity object model

## How It Works

1. The user provides **claimId**, **claimNumber**, or both as inputs.
2. The service uses the inputs to get a list of claim recoveries associated with that claim.
3. The service returns a list of claim recoveries.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65563e93">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65563e99">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65563e93 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65563e99 ">
              <p style="margin-bottom:0;">Claim Id of claim recoveries to obtain.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65563e93 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimNumber</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65563e99 ">
              <p style="margin-bottom:0;">Claim number (<strong class="uicontrol">InsuranceClaim__c.Name</strong>) of claim
                recoveries to obtain.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```
{ 
   "Options": {
      "claimId": "a4X3j0000001iTcEAI"
    }
}
```

## Output JSON

```
{  
  "claimRecoveries": [
    {
      "Name": "Recovery 1",
      "Amount__c": 500,
      "AssignmentDate__c": "2020-04-01",
      "ClaimId__c": "a4X3j0000001iTcEAI",
      "CollectionsAssignmentDate__c": "2020-04-01",
      "Status__c": "Pending",
      "StatusAsOfDate__c": "2020-04-24",
      "Type__c": "Salvage",
      "Id": "a4V3j000000y83BEAQ"
    },
    {
      "Name": "Recovery2",
      "Amount__c": 300,
      "AssignmentDate__c": "2020-04-01",
      "ClaimId__c": "a4X3j0000001iTcEAI",
      "CollectionsAssignmentDate__c": "2020-04-01",
      "Status__c": "Pending",
      "StatusAsOfDate__c": "2020-04-24",
      "Type__c": "Salvage",
      "Id": "a4V3j000000y83GEAQ"
    },
    {
      "Name": "Recovery3",
      "Amount__c": 1000,
      "AssignmentDate__c": "2020-04-01",
      "ClaimId__c": "a4X3j0000001iTcEAI",
      "CollectionsAssignmentDate__c": "2020-04-01",
      "Status__c": "Pending",
      "StatusAsOfDate__c": "2020-04-24",
      "Type__c": "Salvage",
      "Id": "a4V3j000000y83HEAQ"
    }
  ],
  "errorCode": "INVOKE-200",
  "error": "OK"
}
```