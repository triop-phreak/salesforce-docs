---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29b7bf874cc8f6481ba5c5e857e3666788a20eb03da3c8d04439796a1da88cf5
title: InsCensusServiceStd:deleteAllMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestddeleteallmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9540416391e6d11568ff03360866e902641e0c956f0d6afabf8ea6e6fa30ee8
description: Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:deleteAllMembers

Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.

Class: `InsCensusServiceStd`

Method: `deleteAllMembers`

## How It Works

1. The service fetches all primary `GroupCensusMembers` of the provided `censusId`.
2. The service deletes all the primary `GroupCensusMembers`, their dependents, and associated plans.
3. In case of any failure, the service rollbacks the group census member or group census member plan records without any deletion.

## Service Behavior

Understand how different inputs affect the service outputs.

 
| Input | Service Output |
| --- | --- |
| No `censusId` or empty `censusId` | Specify a censusId. |
| Invalid `censusId` | Census ID is not valid. |
| Valid `censusId` | Successfully deleted Group Census Members. |

Understand the recommended batch size for quoting and enrollment.

   
| Process | Total Number of Members | Number of Primary Members | Recommended Batch Size |
| --- | --- | --- | --- |
| Quoting | 150,000 | Up to 30,000 | 15,000 |
| Quoting | 150,000 | 30,000 - 50,000 | 25,000 |
| Enrollment | 150,000 | NA | 500 |

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231247e232">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231247e235">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d231247e232 ">
              <code>censusId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d231247e235 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of the associated census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d231247e232 ">
              <code>batchSize</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d231247e235 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The size of the batch.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```json
{      
    "censusId": "0rfxx000000001dAAA"
    "batchSize":500
}
```

## Output JSON

Complete delete:

```json
{    
    "StatusCode": "Success",
    "StatusMessage": "Successfully deleted Group Census Members.",
}
```