---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fd2f6f6e162bacf4af9f06e94a45776842b3957ce11cb3d9c67301235015249
title: InsCensusServiceStd:getMembersWithPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__getmemberswithplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d7926430566b5985eb888a07b72f27b334c38a3de5031712f2cb9a84fc0cd7
description: Use this service to retrieve the list of census members for a given censusId. Corresponding to these census members, the service retrieves the ContractGroupPlanIds from GroupCensusMemberPlan. The service also retrieves headers based on the fieldsetName and planFieldsetName.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:getMembersWithPlans

Use this service to retrieve the list of census members for a given `censusId`. Corresponding to these census members, the service retrieves the `ContractGroupPlanIds` from `GroupCensusMemberPlan`. The service also retrieves headers based on the `fieldsetName` and `planFieldsetName`.

Class: ​`InsCensusServiceStd`​​

Method: `getMembersWithPlans`

## How It Works

This service has two key functions:

1. Retrieves the list of fields in ​​`GroupCensusMember`​ and ​`GroupCensusMemberPlan`​​.
    - The service uses the parameter `​fieldsetName`​ to retrieve the list of ​`GroupCensusMember​​` fields. If there is no value, fields are retrieved from the default field set. If the entered value doesn't find a match, no fields are retrieved.
    - The service uses the parameter ​`planFieldsetName​` to retrieve the list of ​`GroupCensusMemberPlan`​​ fields. If there is no value, all fields are retrieved. If the entered value doesn't find a match no fields are retrieved.
    - Retrieves relationship fields that are combined to form the JSON ​headers​​ node even if these fields are not included in the `fieldsetName`. These fields are: `PrimaryGroupCensusMemberId`, `RelationshipToPrimaryMember`, `SourceSystemIdentifier`, and `PrimaryMemberSource`.
    - If the `` `contractGroupPlanId` `` parameter has value, it populates the list of contract line records with the following details of the contract:
        
        - Contract Group Plan name
        - Product Type
        - Id of the contract group plans
2. The service uses ​`censusId`​ to retrieve the list of census members from ​`GroupCensusMember`​​ records and contract group plans from `GroupCensusMemberPlan` for each member.
    
    - If the offset has value, it retrieves Primary `GroupCensusMember` rows (ordered by Id) after the offset and then retrieves all the dependents for these Primary Members.
    - If there is a limit value, the service retrieves the Primary `GroupCensusMember` rows (ordered by Id) not greater than the specified limit. It then retrieves all the dependents for these Primary Members. The limit can't be more than 500.
    - If `searchKey` has value, the service retrieves `GroupCensusMember` rows (ordered by Id) along with corresponding family, which has `searchKey` as a substring present in their `FirstName` or `LastName`. If `GroupCensusMember` contains dependents, then service retrieves primary members corresponding to those dependents.
    - If `memberIds` has a value, it retrieves `GroupCensusMember` rows (ordered by Id) whose Id is part of `memberIds` array. Either `memberIds` or `searchKey` has to be provided in input.
    - The information retrieved for each member is based on the fields retrieved from `GroupCensusMember` and `GroupCensusMemberPlan`.
    - The list of members is placed into the ​​`members`​​ node.

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23155e251">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23155e254">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">
              <p style="margin-bottom:0;">No <code>censusId</code> or invalid <code>censusId</code> </p>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">The service retrieves no census member.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">No <code>fieldsetName </code>and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves:</p>
              <ul>
                <li>If <code>StandardFieldset</code> is present, the service takes the list of <code>GroupCensusMember</code> fields present in Standard Fieldset and retrieves the list of <code>GroupCensusMember</code> with ContractGroupPlanIds.</li>

                <li>
                  <p>If Standard Fieldset is not present, the service takes the list of <code>GroupCensusMember</code> fields present in Editable table Fieldset and retrieves the list of <code>GroupCensusMember</code> with ContractGroupPlanIds.</p>
                </li>

                <li>If StandardFieldset and Editable Table Fieldset both are not present, the service throws an error.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">Valid <code>fieldsetName</code> and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">The service lists <code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code> and retrieves the list of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">No <code>planFieldsetName </code>valid <code>fieldsetName</code> and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">The service lists <code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code>, <code>ContractGroupPlanId</code> and Name field of <code>GroupCensusMemberPlan</code>. It retrieves list of <code><code>GroupCensusMember</code></code> with <code>ContractGroupPlanIds</code>. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">Valid <code>planFieldsetName </code>valid <code>fieldsetName</code> and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves:</p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified fieldsetName.</p>
                </li>
                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>. </p>
                </li>
                <li>
                  <p>List of <code>GroupCensusMember </code>with <code>ContractGroupPlanIds</code>.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">Valid <code>contractId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">The service retrieves the contract group plan name, product type, child products, and contract group plan Id as options in the <code>ContractGroupPlanId</code> header field.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">Valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember </code>fields as per the specified fieldsetName.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>.</p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p>Number of retrieved Primary <code>GroupCensusMember</code> is less than or equal to the limit.</p>
                </li>

                <li>
                  <p>Dependents associated with the Primary <code>GroupCensusMember</code> in the list.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">Valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code>.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>. </p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p>Id of each retrieved Primary <code>GroupCensusMember</code> is greater than offset.</p>
                </li>

                <li>
                  <p>Dependents associated with the Primary <code>GroupCensusMember</code> in the list.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">Valid <code>offset </code>and valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code>.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>. </p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p>Number of retrieved Primary <code>GroupCensusMember</code> is less than or equal to the limit.</p>
                </li>

                <li>
                  <p>Dependents associated with the Primary <code>GroupCensusMember</code> in the list.</p>
                </li>

                <li>
                  <p>Id of each retrieved Primary <code>GroupCensusMember</code> is greater than offset.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">Valid <code>searchKey</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified fieldsetName.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code> </p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p> If the list has dependents, the service retrieves primary members corresponding to these dependents. </p>
                </li>

                <li>
                  <p>All the members will contain a <code>searchKey</code> as substring in their <code>FirstName</code> or <code>LastName</code>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">Valid <code>searchKey</code> and valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves:</p>
              <ul>
                <li><code>GroupCensusMember</code> fields as per the specified fieldsetName.</li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>.</p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p> If the list has dependents, the service retrieves primary members corresponding to these dependents. </p>
                </li>

                <li>
                  <p>All the members will contain a <code>searchKey</code> as substring in their <code>FirstName</code> or <code>LastName</code>.</p>
                </li>

                <li>
                  <p>Number of retrieved <code>GroupCensusMember</code> is less than or equal to the specified limit. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e251 ">Valid <code>searchKey</code> and valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code>.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>.</p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p> If the list has dependents, the service retrieves primary members corresponding to these dependents. </p>
                </li>

                <li>
                  <p>All the members will contain a <code>searchKey</code> as substring in their <code>FirstName</code> or <code>LastName</code>.</p>
                </li>

                <li>
                  <p>Id of each retrieved <code>GroupCensusMember</code> is greater than offset.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e251 ">Valid <code>searchKey</code>, valid <code>limit</code> and valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d23155e254 ">
              <p>The service retrieves: </p>
              <ul>
                <li>
                  <p><code>GroupCensusMember</code> fields as per the specified <code>fieldsetName</code>.</p>
                </li>

                <li>
                  <p><code>GroupCensusMemberPlan</code> fields as per the specified <code>planFieldsetName</code>. </p>
                </li>

                <li>
                  <p>List of <code>GroupCensusMember</code> with <code>ContractGroupPlanIds</code>.</p>
                </li>

                <li>
                  <p> If the list has dependents, the service retrieves primary members corresponding to these dependents. </p>
                </li>

                <li>
                  <p>All the members will contain a <code>searchKey</code> as substring in their <code>FirstName</code> or <code>LastName</code>.</p>
                </li>

                <li>
                  <p>Number of retrieved <code>GroupCensusMember</code> is less than or equal to the specified limit. </p>
                </li>

                <li>
                  <p>Id of each retrieved <code>GroupCensusMember</code> is greater than offset.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23155e1026">Options​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23155e1029">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">
                <code>​​​censusId​​​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>Required.​</p>
              <p style="margin-bottom:0;">Id of census whose members must be retrieved. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">​​​<code>contractId</code> </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>​Required​​​.</p>
              <p>Id of Account's current contract.​​​ </p>
              <p style="margin-bottom:0;">Retrieves the contract group plan name, product type, and contract group </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p>​​​</p>
              <p style="margin-bottom:0;"><code>fieldsetName​​​</code></p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>Optional. ​</p>
              <p>Name of field set to retrieve the GroupCensusMember​​ fields. </p>
              <p>If the value is invalid, the service returns no fields. </p>
              <p style="margin-bottom:0;">If there is no value, the service uses the default field set to retrieve ​​GroupCensusMember​​ fields. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">​​​<code>planFieldsetName​​​</code> </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>Optional.</p>
              <p>​​​Retrieves ​GroupCensusMemberPlan​ and ​GroupCensusMember​​ fields when there's a valid plan field set value.​​​</p>
              <p>No fields are returned if the value is not valid.​​​</p>
              <p style="margin-bottom:0;">All ​​GroupCensusMemberPlan​​ fields are returned when there's no value.​​​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">
                <code>​limit​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>Optional.​</p>
              <p style="margin-bottom:0;">The number of census members to be retrieved. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">
                <code>​​​offset​​​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p>Optional​.</p>
              <p style="margin-bottom:0;">The ID of the census member after which the census members must be retrieved. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1026 ">
              <p style="margin-bottom:0;">
                <code>​searchKey​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d23155e1029 ">
              <p style="margin-bottom:0;">A string to search for matching census member records. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON. ​

## Output JSON

The service returns an output JSON formatted as per the example below. The output has details for the members in the census, where ​headers​ is a list of field API names of `GroupCensusMember` and `GroupCensusMemberPlan`. The `members`​​ node ​returns list of selected plans for the member along with the ContractGroupPlanId delimited by ;. The `lastOffset` field shows the ID of the last census member which is retrieved. This value can be used as the offset parameter to get the next rows.

Here's the sample output JSON format:

```json
{ 
   "census":{ 
      "members":[ 
         { 
            "ContractGroupPlanId":"ID1;ID2",
            "Id":"ID",
            "fieldAPI1":"value"
         }
      ],
      "headers":[ 
         { 
            "type":"field type",
            "label":"field label",
            "fieldId":"",
            "name":"fieldAPI1"
         },
         { 
            "options":[ 
               { 
                  "value":"ID",
                  "type":"Product Type",
                  "name":"Contract Group Plan Name"
               }
            ],
            "type":"REFERENCE",
            "label":"Plan",
            "fieldId":"",
            "name":"ContractGroupPlanId"
         }
      ]
   },
   "lastOffset" : "census member Id"
}
```

Here's the sample output JSON:

```json

{ 
   "census":{ 
      "members":[ 
         { 
            "ContractGroupPlanId":"",
            "Id":"a4C4P000000dNdbUAE",
            "LastName":member1,
            "FirstName":primary,
            "Birthdate":"1999-08-08"
         },
         { 
            "ContractGroupPlanId":"a2N4P000006ygEjUAI",
            "Id":"a4C4P000000dNdcUAE",
            "LastName":member1,
            "FirstName":dependent,
            "Birthdate":"1994-08-08"
         },
         { 
            "ContractGroupPlanId":"a2N4P000006ygEjUAI;a2N4P000006ygEiUAI",
            "Id":"a4C4P000000dNdeUAE",
            "LastName":member2,
            "FirstName":primary,
            "Birthdate":"1985-08-08"
         }
      ],
      "headers":[ 
         { 
            "type":"STRING",
            "label":"First Name",
            "fieldId":"",
            "name":"FirstName"
         },
         { 
            "type":"DATE",
            "label":"Birthday",
            "fieldId":"",
            "name":"Birthdate"
         },
         { 
            "type":"STRING",
            "label":"Last Name",
            "fieldId":"",
            "name":"LastName"
         },
         { 
            "type":"REFERENCE",
            "label":"Plan",
            "fieldId":"",
            "name":"ContractGroupPlanId",
             "options":[
               {
                    "value":"a2N4P000006ygEiUAI",
                    "type":"Medical",
                    "name":"rootProd",
                    "childProducts": [
                        {
                            "value": "0rgDC000000000RYAQ",
                            "IsOptional": false,
                            "name": "MandatoryCoverage"
                        },
                        {  
                            "value": "0rgDC000000000RYBQ",
                            "IsOptional": true,
                            "name": "OptionalCoverage"
                        }
                    ]
                },
                {
                    "value":"a2N4P000006ygEjUAI",
                    "type":"Dental",
                    "name":"rootProd2",
                    "childProducts": [
                        {
                            "value": "0rgDC000000000RYCQ",
                            "IsOptional": false,
                            "name": "MandatoryCoverage"
                        },
                        {
                            "value": "0rgDC000000000RYDQ",
                            "IsOptional": true,
                            "name": "OptionalCoverage"
                        }
                    ]
                }
            ]
         }
      ]
   },
   "lastOffset" : "a4C4P000000dNdeUAE"
}
```