---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c1e058d5e7f4b3b6a36f7471e920771ac61cb0474e7773dea6eae536b508ed
title: InsCensusService:updateMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__updatemembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__updatemembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e7ac139c069db66eae532dfe8bd8b74043ac63d478ec291848a541c492c610
description: Use this service to update members in a census to the values in the input JSON. Guest user access is enabled for this service.
products:
  - Insurance
release: "264"
---
# InsCensusService:updateMembers

Use this service to update members in a census to the values in the input JSON. Guest user access is enabled for this service.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:updateMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatemembers.htm&release=264.0.0&type=5 "Use this service to update the values of existing members in a census.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `updateMembers`

## How It Works

This service takes the members from an input JSON and updates the census (as per the given `censusId`) with the new data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If the members list contains primary members and dependents, the input must have all of the members' id (vlocity\_ins\_\_MemberIdentifier\_\_c). All the values should be unique.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254909e85">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254909e91">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d254909e85 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254909e91 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the census with members to
                update.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d254909e85 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254909e91 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Input JSON with details for members to be
                updated.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The input JSON includes `headers`, which lists the fields to be updated; and `members`, which lists members with their corresponding field-value pairs, including fieldId.

`{     "headers": [         {             "type": "STRING",             "label": "Last Name",             "fieldId": "",             "name": "vlocity_ins__LastName__c"         },         {             "type": "STRING",             "label": "First Name",             "fieldId": "",             "name": "vlocity_ins__FirstName__c"         },         {             "type": "DOUBLE",             "label": "FTE",             "fieldId": "",             "name": "vlocity_ins__FTE__c"         },         {             "type": "PICKLIST",             "label": "Gender",             "fieldId": "",             "name": "vlocity_ins__Gender__c"         },         {             "type": "DATE",             "label": "Birthday",             "fieldId": "",             "name": "vlocity_ins__Birthdate__c"         },         {             "type": "BOOLEAN",             "label": "Is Spouse",             "fieldId": "",             "name": "vlocity_ins__IsSpouse__c"         },         {             "type": "BOOLEAN",             "label": "Primary",             "fieldId": "",             "name": "vlocity_ins__IsPrimaryMember__c"         },         {             "type": "REFERENCE",             "label": "Group Class",             "fieldId": "",             "name": "vlocity_ins__GroupClassId__c"         },         {             "type": "STRING",             "label": "Primary Member Identifier",             "fieldId": "",             "name": "vlocity_ins__PrimaryMemberIdentifier__c"         },         {             "type": "STRING",             "label": "Member Identifier",             "fieldId": "",             "name": "vlocity_ins__MemberIdentifier__c"         },         {             "type": "EMAIL",             "label": "Email",             "fieldId": "",             "name": "vlocity_ins__Email__c"         }     ],     "members": [         {             "vlocity_ins__LastName__c": "Robbins",             "vlocity_ins__FirstName__c": "Timmy",             "vlocity_ins__FTE__c": 1,             "vlocity_ins__Gender__c": "Male",             "vlocity_ins__Birthdate__c": "1985-12-13",             "vlocity_ins__IsSpouse__c": true,             "vlocity_ins__IsPrimaryMember__c": true,             "vlocity_ins__GroupClassId__c": "a3yf4000000LdtrAAC",             "vlocity_ins__MemberIdentifier__c": "1", 	             "vlocity_ins__PrimaryMemberIdentifier__c": null, 	             "vlocity_ins__Email__c": "test@vlocity.com"         },         {             "vlocity_ins__LastName__c": "Robbins",             "vlocity_ins__FirstName__c": "Jason",             "vlocity_ins__FTE__c": 1,             "vlocity_ins__Gender__c": "Male",             "vlocity_ins__Birthdate__c": "1985-10-13",             "vlocity_ins__IsSpouse__c": true,             "vlocity_ins__IsPrimaryMember__c": true,             "vlocity_ins__GroupClassId__c": "a3yf4000000LdtrAAC",             "vlocity_ins__MemberIdentifier__c": "2", 	             "vlocity_ins__PrimaryMemberIdentifier__c": null, 	             "vlocity_ins__Email__c": "test1@vlocity.com"         }     ] }`

## Output JSON

The service does not return an output JSON. If any of the entries have errors, those are listed in the output.

`{      "errors":[         {   	      "error":"Birthdate is invalid",             "vlocity_ins__LastName__c": "Robbins",             "vlocity_ins__FirstName__c": "Jason",             "vlocity_ins__FTE__c": 1,             "vlocity_ins__Gender__c": "Male",             "vlocity_ins__Birthdate__c": "1985-10-13",             "vlocity_ins__IsSpouse__c": true,             "vlocity_ins__IsPrimaryMember__c": true,             "vlocity_ins__GroupClassId__c": "a3yf4000000LdtrAAC",             "vlocity_ins__MemberIdentifier__c": "2", 	             "vlocity_ins__PrimaryMemberIdentifier__c": null, 	             "vlocity_ins__Email__c": "test1@vlocity.com"         }    ],    "censusMemberIds":[         "a4C4P000000ed6dUAA"    ] }`