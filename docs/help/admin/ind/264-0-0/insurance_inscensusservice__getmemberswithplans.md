---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62d4cc89cb5503595eaa6dc08f7b1c93401db1951ea86ad670a8b08e0a6813d0
title: InsCensusService:getMembersWithPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__getmemberswithplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmemberswithplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df4699ddd0575f5482f54cb131cc7b90fa811af0cbe1e935365884a257b33774
description: Use this service to retrieve members of a census and their pre-enrolled plans. This service also retrieves field definitions for the GroupCensusMember__c and GroupCensusMemberPlan__c fields.
products:
  - Insurance
release: "264"
---
# InsCensusService:getMembersWithPlans

Use this service to retrieve members of a census and their pre-enrolled plans. This service also retrieves field definitions for the `GroupCensusMember__c` and `GroupCensusMemberPlan__c` fields.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:getMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&release=264.0.0&type=5 "Use this service to retrieve the list of census members for a given censusId. Corresponding to these census members, the service retrieves the ContractGroupPlanIds from GroupCensusMemberPlan. The service also retrieves headers based on the fieldsetName and planFieldsetName.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `getMembersWithPlans`

## How It Works

This service has two key functions:

1. Retrieves the list of fields in  `GroupCensusMember__c` and `GroupCensusMemberPlan__c`.
    
    - The service uses the parameter `fieldsetName` to retrieve the list of `GroupCensusMember__c` fields. If there is no value, fields are retrieved from the default fieldset that is `EditableTable`. If the entered value doesn't find a match no fields are retrieved.
    - The service uses the parameter `planFieldsetName` to retrieve the list of  `GroupCensusMemberPlan__c` fields. If there is no value, all fields are retrieved. If the entered value doesn't find a match no fields are retrieved.
    - If the `contractId` parameter has value, it populates `ContractLineId__c.options`  with the following details of the contract:
        
        - Product name
        - Product type
        - Id of the plans which are a part of the contract.
    - Retrieves relationship fields that are combined to form the JSON `headers` node:
        
        - MemberIdentifier\_\_c
        - PrimaryMemberIdentifier\_\_c
        - RelatedCensusMemberId\_\_c
        - IsPrimaryMember\_\_c
        - IsSpouse\_\_c
        - Id
2. Retrieves the list of members in GroupCensusMember\_\_c.
    
    - This service uses a `censusId` to retrieve census members from `GroupCensusMember__c` and census member plans from `GroupCensusMemberPlan__c`  for each member.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        The `offset` parameter value is used to retrieve the next 2000 `GroupCensusMember__c` rows (ordered by `GroupCensusMember__c` Id) after the offset.
        
        If there's no value for the `offset` parameter, the first 2000 rows are retrieved.
    - The information retrieved for each member is based on the fields retrieved from  `GroupCensusMember__c` and `GroupCensusMemberPlan__c`.
    - A list of members is placed into the `members` node.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38852e290">
              <p style="margin-bottom:0;">Options</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38852e296">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e290 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e296 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Retrieves census with members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e290 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e296 ">
              <p>Required</p>
              <ul>
                <li>
                  <p>Id of Account's current contract.</p>
                </li>

                <li>
                  <p>Retrieves the product name, product type, and contract line item
                    Id as options in the <code>ContractLineId__c</code> header
                    field.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e290 ">
              <p style="margin-bottom:0;">
                <code>planFieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e296 ">
              <p>Optional</p>
              <ul>
                <li>
                  <p>Retrieves <code>GroupCensusMemberPlan__c</code> and
                    <code>GroupCensusMember__c</code> fields of the fieldset when
                    there's a valid value.
                  </p>
                </li>

                <li>
                  <p>No fields are returned if the value is not valid.</p>
                </li>

                <li>
                  <p>All&nbsp;<code>GroupCensusMemberPlan__c</code> fields are returned when
                    there's no value.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e290 ">
              <p style="margin-bottom:0;">
                <code>fieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e296 ">
              <p>Optional</p>
              <ul>
                <li>
                  <p>If it has a valid value, retrieves
                    <code>GroupCensusMember__c</code> fields that are part of the
                    fieldset.
                  </p>
                </li>

                <li>
                  <p>If the value is not valid, no fields are returned.</p>
                </li>

                <li>
                  <p>If there is no value, retrieves&nbsp;<code>GroupCensusMember__c</code>
                    fields that are part of the default fieldset (EditableTable)</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e290 ">
              <p style="margin-bottom:0;">
                <code>offset</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38852e296 ">
              <p>Optional</p>
              <ul>
                <li>
                  <p>If it has no value, retrieves first 2000&nbsp;GroupCensusMember__c rows
                    (ordered by Id).</p>
                </li>

                <li>
                  <p>If it has a valid value,&nbsp;it retrieves the next 2000&nbsp;
                    GroupCensusMember__c rows (ordered by Id) after the offset . For
                    example: If you have the following GroupCensusMember__c rows</p>
                  <p>Id Name</p>
                  <p>aa1 Joe</p>
                  <p>aa2 Ben</p>
                  <p>aa 3 Hardy</p>
                  <p>aa4 Ruth</p>
                  <p>....</p>
                  <p>aa2000 Rex</p>
                  <p>aa2001 Gina</p>
                  <p>aa2002 Liz</p>
                  <p>....</p>
                  <p>aa4000 Shin</p>
                  <p>aa4001 Rob</p>
                  <p>If no offset is specified. it retrieves rows 1 - 2000 (From Joe to
                    Rex). If the offset is set to aa1, the rows retrieved would be rows 2
                    - 2001 (Ben to Gina). If the offset is set to aa2000, the rows
                    retrieved would be rows 2001 - 4000 (Gina to Shin).</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns an output JSON, formatted as per the example below:

```
{  
   "census":{  
      "members":[  
         {  
            "vlocity_ins__ContractLineId__c":"",
            "Id":"a4C4P000000dNdbUAE",
            "vlocity_ins__LastName__c":null,
            "vlocity_ins__FirstName__c":null,
            "vlocity_ins__Birthdate__c":"1999-08-08"
         },
         {  
            "vlocity_ins__ContractLineId__c":"a2N4P000006ygEjUAI",
            "Id":"a4C4P000000dNdcUAE",
            "vlocity_ins__LastName__c":null,
            "vlocity_ins__FirstName__c":null,
            "vlocity_ins__Birthdate__c":"1994-08-08"
         },
         {  
            "vlocity_ins__ContractLineId__c":"a2N4P000006ygEjUAI;a2N4P000006ygEiUAI",
            "Id":"a4C4P000000dNdeUAE",
            "vlocity_ins__LastName__c":null,
            "vlocity_ins__FirstName__c":null,
            "vlocity_ins__Birthdate__c":"1985-08-08"
         }
      ],
      "headers":[  
         {  
            "type":"STRING",
            "label":"First Name",
            "fieldId":"",
            "name":"vlocity_ins__FirstName__c"
         },
         {  
            "type":"DATE",
            "label":"Birthday",
            "fieldId":"",
            "name":"vlocity_ins__Birthdate__c"
         },
         {  
            "type":"STRING",
            "label":"Last Name",
            "fieldId":"",
            "name":"vlocity_ins__LastName__c"
         },
         {  
            "options":[  
               {  
                  "value":"a2N4P000006ygEiUAI",
                  "type":"Medical",
                  "name":"rootProd"
               },
               {  
                  "value":"a2N4P000006ygEjUAI",
                  "type":"Dental",
                  "name":"rootProd2"
               }
            ],
            "type":"REFERENCE",
            "label":"Plan",
            "fieldId":"",
            "name":"vlocity_ins__ContractLineId__c"
         }
      ]
   },
   "lastOffset" : "a4C4P000000dNdeUAE"
}
```