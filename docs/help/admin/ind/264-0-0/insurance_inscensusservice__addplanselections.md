---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1b9998b897cf1eb4daf44269b2d1c51f0c0cb1bbf79d3a3d335f9cd12f85c5
title: InsCensusService:addPlanSelections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__addplanselections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__addplanselections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a72845c083892de442e8c00a27fb231a172817f8764260a69785c4b07f511bb
description: Use this service to insert pre-enrolled plans for each member specified in the input.
products:
  - Insurance
release: "264"
---
# InsCensusService:addPlanSelections

Use this service to insert pre-enrolled plans for each member specified in the input.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:addPlanSelections](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addplanselections.htm&release=264.0.0&type=5 "Use this service to create GroupCensusMemberPlan records for existing GroupCensusMember records. It uses the ContractGroupPlans specified in the input JSON for adding plans to each GroupCensusMember. The service also accepts optional coverages per member such that primary members and dependents can be enrolled into different coverages under the same plan.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `addPlanSelections`

## How It Works

- The `ContractLineId__c` node contains the `ContractLineItem__c` Ids that the member is pre-enrolled in.
- For each of `ContractLineItem__c` Id, the service evaluates whether the plan is valid for the member as follows:
    
    - The `contractId` is valid for the `censusId`;
    - The `ContractLineItem__c` Id is valid for the `contractId`;
    - The product type of the `ContractLineItem__c` for the primary member isn’t equal to the product types listed in the primary member's `OptOutTypes__c`;
    - The product type of the `ContractLineItem__c` for a dependent isn’t equal to the product types listed in the dependent's `OptOutTypes__c`, and the product type of the `ContractLineItem__c` isn’t be equal to the product types listed in the dependent's primary member's `OptOutTypes__c`.
- The Ids of successfully created `GroupCensusMemberPlan__c` entries are returned.
- The service also deletes newly created members (`isNewMember` is set to true in the JSON object) that don’t have entries in `GroupCensusMemberPlan__c` and when `onlySaveMembersWithValidProducts` is set to true.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90265e190">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90265e196">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e190 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e196 ">
              <p>Required.</p>
              <p>Id of census with the members whose plans must
                be inserted.</p>
              <p style="margin-bottom:0;">Validates that the contractId belongs to the
                account/census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e190 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e196 ">
              <p>Required.</p>
              <p>Id of Account's current
                contract.</p>
              <p style="margin-bottom:0;">Validates that the plans for each member are part of
                the contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e190 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e196 ">
              <p>Required.</p>
              <p>JSON object with two nodes:</p>
              <ul>
                <li>
                  <p>headers— The API name of contract line Id (<code>ContractLineId__c</code>).</p>
                </li>

                <li>
                  <p>members—List of members with plans to be inserted or updated. It
                    must include the following two nodes:</p>
                  <ul>
                    <li>
                      <p><code>Id</code> — The census member Id
                        (<code>GroupCensusMember__c.Id</code>).</p>
                    </li>

                    <li>
                      <p><code>ContractLineId__c</code> — The list of the plans
                        (<code>ContractLineItem__c.Id</code>) that the member is
                        pre-enrolled in. The contract line items are delimited by
                        semicolon(;).</p>
                    </li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e190 ">
              <p style="margin-bottom:0;">
                <code>onlySaveMembersWithValidProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90265e196 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If true, new members without entries
                in&nbsp;<code>GroupCensusMemberPlan__c</code> are deleted. The default value
                is false.</p>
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
   "onlySaveMembersWithValidProducts":true,
   "census":{  
      "headers":[  
         {  
            "name":"vlocity_ins__ContractLineId__c"
         },
      ],
      "members":[  
         {  
            "Id":"Census Member ID",
            "isNewMember":true,
            "vlocity_ins__ContractLineId__c": "ContractLineItem__c.Id;ContractLineItem__c.Id"
            
         },
         {  
            "Id":"Census Member ID",
            "isNewMember":true,
            "vlocity_ins__ContractLineId__c": "ContractLineItem__c.Id;ContractLineItem__c.Id"
         }
      ]
   },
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
            "vlocity_ins__ContractLineId__c": "a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ",
            "Id":"a4C4P000000d7POUAY"
         }
      ],
      "headers":[  
         {  
            "name":"vlocity_ins__ContractLineId__c"
         }
      ]
   }
}
```

## Output JSON

The service returns the list of successfully inserted `GroupCensusMemberPlan__c` Ids. It also provides the list of errors encountered. These errors are grouped per member.

Here's the format of the output JSON:

```
{  
   "memberPlanIds":[  
      "GroupCensusMemberPlan__c.Id"
   ],
   "errors":[  
      {  
         "error":"error"
      }
   ]
}
```

The service returns an output JSON, formatted as per the following sample:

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
         "error":"ContractLineItem__c value is not valid:8004P000000zJKjQAM; Medical",
         "numPlans":2,
         "Id":"a4C4P000000ed6dUAA",
         "isNewMember":true,
         "vlocity_ins__ContractLineId__c":"8004P000000zJKjQAM;Medical"
      }
   ]
}
```