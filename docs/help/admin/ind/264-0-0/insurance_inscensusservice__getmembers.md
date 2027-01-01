---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9e5946d78606243179807b60eda6bfa64d71876d7a061accd49e5b64ce16e1c
title: InsCensusService:getMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__getmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__getmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67fca99c59cc21cac3f6d5f94e2363d5a997448c42b8e7d0bbc7135da275e3f3
description: Use this service to retrieve the members of a census. It also retrieves the fields. Guest user access is enabled for this service.
products:
  - Insurance
release: "264"
---
# InsCensusService:getMembers

Use this service to retrieve the members of a census. It also retrieves the fields. Guest user access is enabled for this service.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:getMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&release=264.0.0&type=5 "Use this service to retrieve the members of a census from the GroupCensusMember. It also retrieves the headers based on the fieldsetName.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `getMembers`

## How It Works

This service has two key functions:

1. Retrieve the list of GroupCensusMember\_\_c fields based on a fieldset defined in fieldset Name parameter. The output always contain MemberIdentifier\_\_c, PrimaryMemberIdentifier\_\_c, RelatedCensusMemberId\_\_c, IsPrimaryMember\_\_c and IsSpouse\_\_c even if they are not in the fieldset.
2. Retrieve the `GroupCensusMember__c` records.
    
    1. The service uses a `censusId` to retrieve census members from `GroupCensusMember__c`.
    2. If the offset parameter has value, it retrieves 2000 rows after the offset.
    3. The list of members is placed into the `members` node.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243360e130">
              <p style="margin-bottom:0;">Options</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243360e136">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e130 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e136 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Retrieves census with members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e130 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e136 ">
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
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e130 ">
              <p style="margin-bottom:0;">
                <code>fieldsetName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e136 ">
              <p>Optional</p>
              <ul>
                <li>
                  <p>If it has a valid value, retrieves
                    <code>GroupCensusMember__c</code> fields that is part of the
                    fieldset.
                  </p>
                </li>

                <li>
                  <p>If the value is not valid, no fields are returned.</p>
                </li>

                <li>
                  <p>If there is no value, retrieves&nbsp;<code>GroupCensusMember__c</code>
                    fields that is part of the default fieldset (EditableTable)</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e130 ">
              <p style="margin-bottom:0;">
                <code>offset</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243360e136 ">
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

The service returns an output JSON, formatted as per the example below, with details for the members in the census, where `headers` is a list of valid fields according to the Census Member fieldset `EditableTable` and `members` is a list of members which includes a fieldId for each member.

```
{
  "headers": [
    {
      "type": "STRING",
      "label": "Last Name",
      "fieldId": "",
      "name": "vlocity_ins__LastName__c"
    },
    {
      "type": "STRING",
      "label": "First Name",
      "fieldId": "",
      "name": "vlocity_ins__FirstName__c"
    },
    {
      "type": "DOUBLE",
      "label": "FTE",
      "fieldId": "",
      "name": "vlocity_ins__FTE__c"
    },
    {
      "type": "PICKLIST",
      "label": "Gender",
      "fieldId": "",
      "name": "vlocity_ins__Gender__c"
    },
    {
      "type": "DATE",
      "label": "Birthday",
      "fieldId": "",
      "name": "vlocity_ins__Birthdate__c"
    },
    {
      "type": "BOOLEAN",
      "label": "Is Spouse",
      "fieldId": "",
      "name": "vlocity_ins__IsSpouse__c"
    },
    {
      "type": "BOOLEAN",
      "label": "Primary",
      "fieldId": "",
      "name": "vlocity_ins__IsPrimaryMember__c"
    },
    {
      "type": "REFERENCE",
      "label": "Group Class",
      "fieldId": "",
      "name": "vlocity_ins__GroupClassId__c"
    },
    {
      "type": "STRING",
      "label": "Primary Member Identifier",
      "fieldId": "",
      "name": "vlocity_ins__PrimaryMemberIdentifier__c"
    },
    {
      "type": "STRING",
      "label": "Member Identifier",
      "fieldId": "",
      "name": "vlocity_ins__MemberIdentifier__c"
    },
    {
      "type": "EMAIL",
      "label": "Email",
      "fieldId": "",
      "name": "vlocity_ins__Email__c"
    },
    {
      "type": "REFERENCE",
      "label": "Primary Census Member",
      "fieldId": "",
      "name": "vlocity_ins__RelatedCensusMemberId__c"
    }
  ],
  "members": [
    {
      "vlocity_ins__LastName__c": "Robbins",
      "vlocity_ins__FirstName__c": "Timmy",
      "vlocity_ins__FTE__c": 1,
      "vlocity_ins__Gender__c": "Male",
      "vlocity_ins__Birthdate__c": "1985-12-13",
      "vlocity_ins__IsSpouse__c": true,
      "vlocity_ins__IsPrimaryMember__c": true,
      "vlocity_ins__GroupClassId__c": "a3yf4000000LdtrAAC",
      "vlocity_ins__MemberIdentifier__c": "1",
	       "vlocity_ins__PrimaryMemberIdentifier__c": null,
	       "vlocity_ins__Email__c": "test@vlocity.com",
		"vlocity_ins__RelatedCensusMemberId__c" : null
    },
    {
      "vlocity_ins__LastName__c": "Robbins",
      "vlocity_ins__FirstName__c": "Jason",
      "vlocity_ins__FTE__c": 1,
      "vlocity_ins__Gender__c": "Male",
      "vlocity_ins__Birthdate__c": "1985-10-13",
      "vlocity_ins__IsSpouse__c": true,
      "vlocity_ins__IsPrimaryMember__c": true,
      "vlocity_ins__GroupClassId__c": "a3yf4000000LdtrAAC",
      "vlocity_ins__MemberIdentifier__c": "2",
	       "vlocity_ins__PrimaryMemberIdentifier__c":"1",
	       "vlocity_ins__Email__c": "test1@vlocity.com",
		"vlocity_ins__RelatedCensusMemberId__c" : "a3yf4000000MdtrAAC"
    }
  ]
}
```