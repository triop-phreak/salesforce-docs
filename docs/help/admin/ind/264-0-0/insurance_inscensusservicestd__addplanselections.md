---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 727e499b2da9aead01d22a6cf5f5299f530f1b5a60d71896ccb1289667023f0d
title: InsCensusServiceStd:addPlanSelections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__addplanselections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addplanselections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d16bb1942426650c08c0c2bf44120bc223d9c10af6808b1e7e10c7b10c9940
description: Use this service to create GroupCensusMemberPlan records for existing GroupCensusMember records. It uses the ContractGroupPlans specified in the input JSON for adding plans to each GroupCensusMember. The service also accepts optional coverages per member such that primary members and dependents can be enrolled into different coverages under the same plan.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:addPlanSelections

Use this service to create `GroupCensusMemberPlan` records for existing `GroupCensusMember` records. It uses the `ContractGroupPlans` specified in the input JSON for adding plans to each `GroupCensusMember`. The service also accepts optional coverages per member such that primary members and dependents can be enrolled into different coverages under the same plan.

Class: ​`InsCensusServiceStd`​​

Method: `addPlanSelections`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If the plan selections for every member are uploaded using CSV, use the `InsCensusServiceStd:updateMembersWithPlans` service.

GroupCensus and Contract must have the same group account.

ContractGroupPlan status must be active.

## How It Works

The service uses `censusId` and `contractId` to insert members' selected plans.

1. For each of its `ContractGroupPlan` IDs, the service evaluates whether the plan is valid for the member based on these factors:
    - The `contractId` is valid for the `censusId`.
    - The ​`ContractGroupPlan`​​ Id is valid for the ​`contractId​`.
    - `IsOptOutAllPlans` is false.
    - When ContractGroupPlan has record type as Product (ContractGroupPlan of parent):
        
        - The product type of the ​​`ContractGroupPlan`​​ for the primary member must not be equal to the product types listed in the primary member's ​`OptOutPlanTypes`​​.
        - The product type of the ​​`ContractGroupPlan​​` for a dependent must not be equal to the product types listed in the dependent's ​`OptOutPlanTypes`​​, and the product type of the ​`ContractGroupPlan`​​ must not be equal to the product types listed in the ​`OptOutPlanTypes`​​ of dependent's primary member.
    - When ContractGroupPlan has record type as CoverageSpec (ContractGroupPlan of child):
        
        - The product type of the ​​`ContractGroupPlan`​​ of a child for the primary member must not be equal to the product types listed in the primary member's ​`OptOutPlanTypes`​​.
        - The product type of the ​​`ContractGroupPlan​​` of a child for a dependent must not be equal to the product types listed in the dependent's ​`OptOutPlanTypes`​​, and the product type of the ​`ContractGroupPlan`​​ must not be equal to the product types listed in the ​`OptOutPlanTypes`​​ of dependent's primary member.
2. The Ids of successfully created `GroupCensusMemberPlan` entries are returned for valid plans.
3. The service retrieves the valid plans for eligible group classes for the given contract. Enrollment in a root plan and its coverages depends on whether the member's class is eligible for the plan, and if the plan accepts members not associated with any class.
    
    If the service determines that a census member can enroll in a plan, the plan is added to the `GroupCensusMemberPlan`.
    
    - A plan is added to a `GroupCensusMemberPlan` if:
        
        - A census member is associated with a valid group class and a `ContractGroupPlanGroupClass` record exists with the group class and the plan.
        - A census member is associated with a valid group class, no `ContractGroupPlanGroupClass` record exists for the group class, and the plan doesn't exist for any other group class.
        - A census member is not associated with a valid group class and no `ContractGroupPlanGroupClass` record exists with the plan.
    - A plan is not added to a `GroupCensusMemberPlan` if:
        
        - A census member is associated with a valid group class, no `ContractGroupPlanGroupClass` record exists for the group class, but the plan does exist for another group class.
        - A census member is not associated with a valid group class and a `ContractGroupPlanGroupClass` record exists with the plan and group classes.
4. When invalid `contractGroupPlanIds` are passed for a `groupCensusMember` (the flag `isNewMember` is true), the service deletes the `groupCensusMember` records and doesn't create any new `GroupCensusMemberPlan` records for the `groupCensusMember`. Expect this output only when the flag `onlySaveMembersWithValidProducts` is set true in the JSON object.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69345e305">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69345e311">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e305 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e311 ">
              <p>Required.</p>
              <p>Id of census with the members whose plans must be inserted.</p>
              <p style="margin-bottom:0;">Validates that the <code>contractId</code> belongs to the account/census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e305 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e311 ">
              <p>Required.</p>
              <p>Id of Account's current contract.</p>
              <p style="margin-bottom:0;">Validates that the plans for each member are part of the contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e305 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e311 ">
              <p>Required.</p>
              <p>JSON input with two nodes:</p>
              <ul>
                <li>
                  <p>headers— List of field API names of <code>GroupCensusMemberPlan</code>.</p>
                </li>

                <li>
                  <p>members—List of members with plans to be inserted or updated. It must include the following nodes:</p>
                  <ul>
                    <li>
                      <p><code>Id</code> — The census member Id.</p>
                    </li>

                    <li>
                      <p><code>isNewMember</code> - True if the member is newly inserted</p>
                    </li>

                    <li>
                      <p><code>ContractGroupPlan</code> - The list of selected plans for the member. Delimit the contract group plan IDs by a semicolon (;).</p>
                    </li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e305 ">
              <p style="margin-bottom:0;">
                <code>onlySaveMembersWithValidProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e311 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If true, new members without entries in&nbsp;<code>GroupCensusMemberPlan</code> are deleted. The default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69345e487">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69345e490">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">No <code>censusId</code> or invalid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">The service adds no member plan. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">No <code>contractId</code> or invalid <code>contractId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">The service adds no member plan. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d69345e487 ">Invalid <code>contractId</code> for the census specified</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d69345e490 ">The service adds no member plan. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">No rows to insert/update</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">The service adds no member plan. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">Row has no ID (<code>GroupCensusMember.Id</code>)</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">The service adds no member plan. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">Invalid <code>ContractGroupPlanId</code> for the contract specified</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">
              <p>The service creates no member plan.</p>
              <p>If <code>onlySaveMembersWithValidProducts</code> is true and the member is new, the service does the following:</p>
              <ul>
                <li>Deletes the member with no valid plans. </li>

                <li>Creates a member if it has at least one valid plan.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d69345e487 ">Invalid <code>ContractGroupPlanId</code> for the member (due to opt-out)</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d69345e490 ">
              <p>Member plan is not created</p>
              <p>If <code>onlySaveMembersWithValidProducts</code> is true and the member is new, the service does the following:</p>
              <ul>
                <li>Deletes the member with no valid plans. </li>

                <li>Creates a member if it has at least one valid plan.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">The primary member opts out of a product type</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">
              <p><code>IsOptOutAllPlans</code> takes precedence, followed by <code>OptOutPlanTypes</code>.</p>
              <ul>
                <li>If <code>IsOptOutAllPlans</code> = true, the service doesn't create a member plan even if you specify a product for enrollment.</li>

                <li>If <code>IsOptOutAllPlans</code> = false and a product is specified for member enrollment, but its product type is the same as the opt-out entry, then the service doesn't create a member plan. </li>

                <li>If IsOptOutAllPlans = false and coverage is specified for member enrollment with the parent product type same as the opt-out entry, the service doesn't create a member plan. </li>

              </ul>
              <p style="margin-bottom:0;">If the primary member opts out of a product type, the dependents also opt out of that product type. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e487 ">Dependent member opts out of a product type</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d69345e490 ">
              <p><code>IsOptOutAllPlans</code> takes precedence, followed by <code>OptOutPlanTypes</code> </p>
              <ul>
                <li>If <code>IsOptOutAllPlans</code> = true, the service doesn't create a member plan even if you specify a product for enrollment.</li>

                <li>If <code>IsOptOutAllPlans</code> = false and a product is specified for member enrollment, but if its product type is the same as the opt-out entry, the service doesn't create a member plan. </li>

                <li>
                  <p>If IsOptOutAllPlans = false and coverage is specified for member enrollment with the parent product type same as the opt-out entry, the service doesn't create a member plan. </p>
                </li>

              </ul>
              <p>If the primary member opts out of a product type, the dependents also opt out of that product type. </p>
              <p style="margin-bottom:0;">If <code>IsOptOutAllPlans</code> = true for a primary member, the same output is applicable for the associated dependents. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```
{ 
   "censusId":"ID",
   "contractId":"ID",
   "census":{ 
      "headers":[ 
         { 
            "name":"GroupCensusMemberPlan.fieldAPI1"
         },
         { 
            "name":"GroupCensusMemberPlan.fieldAPI2"
         }
      ],
      "members":[ 
         { 
            "Id":"Census Member ID",
            "isNewMember":true,
            "GroupCensusMemberPlan.fieldAPI1":"value1",
            "GroupCensusMemberPlan.fieldAPI2":"value2",
            "ContractGroupPlanId": "ContractGroupPlan.Id;ChildContractGroupPlan.Id"
         },
         { 
            "Id":"Census Member ID",
            "isNewMember":true,
            "GroupCensusMemberPlan.fieldAPI1":"value1",
            "GroupCensusMemberPlan.fieldAPI2":"value2",
            "ContractGroupPlanId": "ContractGroupPlan.Id;ChildContractGroupPlan.Id"
         }
      ]
   },
   "onlySaveMembersWithValidProducts" : true
}
```

Here's an example of the input JSON:

```
{ 
   "censusId":"a4D4P000000hbjSUAQ",
   "contractId":"8004P000000zF2dQAE",
   "census":{ 
      "members":[ 
         { 
            "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ",
            "Id":"a4C4P000000d7POUAY"
         }
      ],
      "headers":[ 
         { 
            "name":"ContractGroupPlanId"
         }
      ]
   }
}
```

## Output JSON

The service returns the list of successfully inserted `GroupCensusMemberPlan` Ids. It also provides the list of errors encountered. These errors are grouped per member.

Here's the format of the output JSON:

```
{ 
   "memberPlanIds":[ 
      "GroupCensusMemberPlan.Id"
   ],
   "errors":[ 
      { 
         "error":"error"
      }
   ]
}
```

The service returns an output JSON, formatted like this:

```
{ 
   "memberPlanIds":[ 
      "a4B4P000006jKsMUAU",
      "a4B4P000006jKsNUAU",
      "a4B4P000006jKsOUAU",
      "a4B4P000006jKsPUAU"
   ],
   "errors":[ 
      { 
         "numPlansError":2,
         "error":"ContractGroupPlan value is not valid:8004P000000zJKjQAM; Medical",
         "numPlans":2,
         "Id":"a4C4P000000ed6dUAA",
         "isNewMember":true,
         "ContractGroupPlan":"8004P000000zJKjQAM;Medical"
      }
   ]
}
```