---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce6c04db764ac9e32377a36c10968c0b17c997f752cd0ada24007247d7ccf43
title: InsCensusServiceStd:getMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__getmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da0e4190821f51a0f2a4f47fa7993c75c0a09b0f0dadc51e354cf03c686ca1e9
description: Use this service to retrieve the members of a census from the GroupCensusMember. It also retrieves the headers based on the fieldsetName.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:getMembers

Use this service to retrieve the members of a census from the `GroupCensusMember`. It also retrieves the headers based on the `fieldsetName`.

Class: ​`InsCensusServiceStd​`

Method: `getMembers`

The service accepts input in this format.

    
| censusId | fieldsetName | Offset | limit | searchKey |
| --- | --- | --- | --- | --- |
| c101 | test\_fieldset | cmember101 | integer | prefix |

The service uses input values to generate output that fits into your product model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d326740e122">census</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326740e125">lastOffSet</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="census" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e122 ">
            <strong>headers</strong>
          </td>

          <td data-label="lastOffSet" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e122 ">
            <strong>members</strong>
          </td>

          <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d326740e125 "> Id of last census member</td>

        </tr>
        <tr class="">
          <td data-label="census" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e122 ">List of fields </td>

          <td data-label="lastOffSet" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e122 ">List of Members</td>

        </tr>
      </tbody>
    </table>

## How It Works

This service has two key functions:

1. Retrieves the list of `GroupCensusMember` fields and headers based on the `fieldetName`. The output always has `PrimaryGroupCensusMemberId`, `RelationshipToPrimaryMember`, `SourceSystemIdentifier`, and `PrimaryMemberSource` even if these fields are not included in the `fieldsetName`.
2. The service uses `​censusId`​ to retrieve the list of census members from ​`GroupCensusMember​​` records.
    1. If the offset has value, it retrieves Primary `GroupCensusMember` rows (ordered by Id) after the offset and then retrieves all the dependents for these Primary Members.
    2. If there is a limit value, the service retrieves the Primary `GroupCensusMember` rows (ordered by Id) not greater than the specified limit. It then retrieves all the dependents for these Primary Members. The limit can't be more than 500.
    3. If `searchKey` has value, the service retrieves `GroupCensusMember` rows (ordered by Id) along with corresponding family, which have `searchKey` as a substring present in their `FirstName` or `LastName`.
    4. If `memberIds` has a value, it retrieves `GroupCensusMember` rows (ordered by Id) whose Id is part of `memberIds` array. Either `memberIds` or `searchKey` has to be provided in input.
    5. If `withPlans` is set to `true`, the service retrieves a list of selected plans for each member. The valid `ContractGroupPlanId` for each member are delimited by a semicolon and returned as a string.
    6. The information retrieved for each member is based on the fields retrieved from `GroupCensusMember`.
    7. The list of members is placed into the `members` node.

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326740e304">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326740e307">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">No <code>censusId</code> or invalid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">The service retrieves no census member.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">No <code>fieldsetName </code>and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <ul>
                <li>If the <code>StandardFieldset</code> is present, the service takes it as the default field set and retrieves the list of <code>GroupCensusMember</code>.</li>

                <li>If <code>StandardFieldset</code> is not present, the service consumes list of <code>GroupCensusMember</code> fields present in Editable table Fieldset and retrieves the list of <code>GroupCensusMember</code>.</li>

                <li>If <code>StandardFieldset</code> and Editable Table Fieldset both are not present, the service throws an error. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e304 ">Valid <code>fieldsetName</code> and valid <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e307 ">The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">Valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <p style="margin-bottom:0;">The service retrieves the list of <code>GroupCensusMember</code> within the specified limit. This list also includes dependents associated with the primary members. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">Valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <p>The service retrieves the list of <code>GroupCensusMember</code>. This list also includes dependents associated with the primary members. </p>
              <ul>
                <li>Id of each retrieved Primary <code>GroupCensusMember</code> is greater than offset.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">Valid <code>offset </code>and valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <p>The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>.</p>
              <ul>
                <li>Id of each retrieved Primary <code>GroupCensusMember</code> is greater than offset.</li>

                <li>Number of retrieved Primary <code>GroupCensusMember</code> is less than or equal to the specified limit.</li>

                <li>
                  <p>Retrieves dependents associated with the Primary <code>GroupCensusMember</code> in the list.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e304 ">Valid <code>searchKey</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e307 ">
              <p style="margin-bottom:0;">The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>. If the list has dependents, the service retrieves primary members corresponding to these dependents. All the members will contain <code>searchKey</code> as a substring in their <code>FirstName</code> or <code>LastName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">Valid <code>searchKey</code> and valid <code>limit</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <p style="margin-bottom:0;">The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>. If the list has dependents, the service also retrieves primary members corresponding to these dependents. All the members will contain <code>searchKey</code> as a substring in their <code>FirstName</code> or <code>LastName</code>. Number of retrieved <code>GroupCensusMember</code> will not be greater than limit.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e304 ">Valid <code>searchKey </code>and valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e307 ">
              <p style="margin-bottom:0;">The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>. If the list has dependents, the service also retrieves primary members corresponding to these dependents. All the members will contain <code>searchKey</code> as a substring in their <code>FirstName</code> or <code>LastName</code>. Id of each retrieved <code>GroupCensusMember</code> is greater than offset.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e304 ">Valid <code>searchKey</code>, valid <code>limit</code> and valid <code>offset</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d326740e307 ">
              <p>The service retrieves the list of <code>GroupCensusMember</code> fields present in the given field set and the list of <code>GroupCensusMember</code>.</p>
              <ul>
                <li>All the members will contain <code>searchKey</code> as a substring in their <code>FirstName</code> or <code>LastName</code>.</li>

                <li>Id of each retrieved <code>GroupCensusMember</code> is greater than offset.</li>

                <li>Number of retrieved <code>GroupCensusMember</code> is less than or equal to the limit.</li>

                <li>If the list has dependents, the service also retrieves primary members corresponding to these dependents.</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326740e671">Options​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326740e674">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e671 ">
              <p style="margin-bottom:0;">​​​<code>censusId</code>​​​</p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e674 ">
              <p>Required.​</p>
              <p style="margin-bottom:0;">Id of census whose members must be retrieved. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e671 ">
              <p>​​​</p>
              <p style="margin-bottom:0;"><code>fieldsetName​​​</code></p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e674 ">
              <p>Optional. ​</p>
              <p>Name of the field set to retrieve the <code>GroupCensusMember​​</code> fields. </p>
              <p>If the value is invalid, the service returns no fields. </p>
              <p style="margin-bottom:0;">If there is no value, the service uses the default field set to retrieve ​​<code>GroupCensusMember</code>​​ fields. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e671 ">
              <p style="margin-bottom:0;">
                <code>​limit​</code>
              </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e674 ">
              <p>Optional.​</p>
              <p style="margin-bottom:0;">The number of census members to be retrieved. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e671 ">
              <p style="margin-bottom:0;">​​​<code>offset​​​</code> </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e674 ">
              <p>Optional​.</p>
              <p style="margin-bottom:0;">The ID of the census member after which the census members must be retrieved. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e671 ">
              <p style="margin-bottom:0;">​<code>searchKey​</code> </p>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d326740e674 ">
              <p style="margin-bottom:0;">A string to search for matching census member records. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns an output JSON with a list of fields, list of members, and `lastOffSet` value.

```
{ 
   "census":{ 
      "members":[ 
         { 
            "Id":"a4C4P000000dNdbUAE",
            "LastName":member1,
            "FirstName":primary,
            "Birthdate":"1999-08-08"
         },
         { 
            "Id":"a4C4P000000dNdcUAE",
            "LastName":member1,
            "FirstName":dependent,
            "Birthdate":"1994-08-08"
         },
         { 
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
         }
      ]
   },
   "lastOffset" : "a4C4P000000dNdeUAE"
}
```