---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b034127b548d2346ae42a590cdb8b926ae9b2718a90e8c27a21fb94cb00a6715
title: InsClaimRecoveryService:save
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimrecoveryservice__save.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__save.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c74a57c0b080fbb5e58d41351e1691053c3d7bf8ed25346c2a7025f11a596d
description: Use this service to accept an input of a list of information, which is transformed to create and update records for the InsuranceClaimRecovery__c, an object that represents the recovery of funds for a claim.
products:
  - Insurance
release: "264"
---
# InsClaimRecoveryService:save

Use this service to accept an input of a list of information, which is transformed to create and update records for the InsuranceClaimRecovery\_\_c, an object that represents the recovery of funds for a claim.

Class: **InsClaimRecoveryService**

Method: **save**

Works with: Vlocity object model

## How It Works

1. Takes the input JSON for a list of fields and values and saves this information in a Claim Recovery record.
    
    The option JSON must contain **inputKey**, which is the name of the input JSON that contains the claim recovery information.
2. Passes the inputs.
3. Passes these inputs and options JSON to the service and gets the service's output.
4. If no input jSON or no **inputKey** element in the output JSON, the service ends unsuccessfully.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319933e99">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319933e105">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d319933e99 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">inputKey</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319933e105 ">
              <p style="margin-bottom:0;">The node/element name of the input JSON that you're going to
                pass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d319933e99 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">allOrNone</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319933e105 ">
              <p style="margin-bottom:0;">Boolean value that determines if saving will proceed even if there
                are records in the list that has errors.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```
{ 
   "claimRecovery": [
    {
      "status": "Pending",
      "type": "Salvage",
      "collectionsAssignmentDate": "2020-04-02",
      "assignmentDate": "2020-04-01",
      "amount": 300,
      "claimIdOrNumber": "a4X3j0000001iTcEAI",
      "Name": "Recovery1"
    },
    {
      "status": "Pending",
      "type": "Salvage",
      "collectionsAssignmentDate": "2020-04-16",
      "assignmentDate": "2020-04-01",
      "amount": 1000,
      "claimIdOrNumber": "a4X3j0000001iTcEAI",
      "Name": "Recovery2"
    }
  ]
}
```

## Output JSON

```
{  
  "numberOfFailedSave": 0,
  "failedSavingErrors": [],
  "processedClaimRecoveries": [
    "a4V3j000000y83GEAQ",
    "a4V3j000000y83HEAQ"
  ],
  "error": "OK"
}
```