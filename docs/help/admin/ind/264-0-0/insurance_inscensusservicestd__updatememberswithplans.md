---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9cc61ef44a10008710f8ee11974324ee5170fe5885503fa354dc9d3ae3fa0b7
title: InsCensusServiceStd:updateMembersWithPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__updatememberswithplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatememberswithplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0698d59b10db075cbc3d41f9227c70cee43536899958ab87df877045588ede
description: Use this service to populate a group census with primary members, their dependents, and their pre-enrolled plan. This service updates existing GroupCensusMember by memberKey and creates GroupCensusMemberPlan records for existing GroupCensusMember records. It uses the ContractGroupPlans specified in the input JSON to update plans for each GroupCensusMember.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:updateMembersWithPlans

Use this service to populate a group census with primary members, their dependents, and their pre-enrolled plan. This service updates existing _`GroupCensusMember`_ by `memberKey` and creates _`GroupCensusMemberPlan`_ records for existing _`GroupCensusMember`_ records. It uses the _`ContractGroupPlans`_ specified in the input JSON to update plans for each _`GroupCensusMember`_.

Class: ​`InsCensusService​​Std`

Method: `updateMembersWithPlans`

## How It Works

1. The service passes censusId and census input JSON to update members with plans.
2. census JSON consists of two lists - `headers` and `members`.
    
    1. `headers` is the list of fields' metadata comprising of `fieldId`, `type`, `label` and `name`. Here name is the field's API Name (with the namespace for managed package and custom fields). The `headers` must contain `ContactGroupPlanId.`
    2. `members` is the list of members to be updated in the census. The `members` must contain `ContactGroupPlanId` separated by semicolon(;) for multiple plans.
3. The service calls `updateMembers` by MemberKey to save data about the members, parsing through the members in the JSON object.
4. The service adds `isNewMember` as true for all new members. It also populates Id for each GroupCensusMember.
5. The service then calls `InsCensusServiceStd: addPlanSelections` to create `GroupCensusMemberPlan` for each member. It also accepts optional coverages per member so that primary members and dependents are enrolled into different coverages under the same plan.

## updateMembers by MemberKey

1. The service parses the members' data with the fields provided in `headers`. `headers` must contain all the fields' metadata used in the members' list.
2. The service separates primary members and dependent members based on `RelationshipToPrimaryMember`.
    
    1. If the members list contains primary members and dependents, the input must have `SourceSystemIdentifier` for all of the members. All the members must have a unique `SourceSystemIdentifier`. Additionally, all the dependents must have `PrimaryMemberSource` or `PrimaryGroupCensusMemberId` (If the primary member is already present in the census).
    2. If the list is a combination of primary and dependent members, then ensure every dependent member and primary member exists in members' list.
3. The service processes new `GroupClass`. If the service has `GroupClass.Name` instead of `GroupClassId`, then it fetches `GroupClass` with the name and creates a new `GroupClass` with the same name if not found.
    
    1. If the service has `GroupClass.Name`, then also include `AccountId` in the members' data.
    2. `header` for `GroupClass.Name`: `{"type":"STRING","label":"Group Class Name","fieldId":"","name":"GroupClass.Name"}`.
    3. If the provided `GroupClass` is invalid, an error is returned. The `GroupClass` is considered valid if:
        
        - `GroupClass` is linked to member's group account.
        - The contract's effective period is between `StartDate` and `EndDate` of `GroupClass`.
        - The contract's `StartDate` and `EndDate` is fetched using `ContractId` provided as an input to service
4. The services processes `PrimaryMemberSource` for dependents with `PrimaryGroupCensusMemberId`.
    
    1. If the service has both `PrimaryMemberSource` and `PrimaryGroupCensusMemberId`, then service considers `PrimaryGroupCensusMemberId` as source and updates `PrimaryMemberSource` of dependent to contain `SourceSystemIdentifier` of primary.
5. The service saves all Primary Members first.
6. It parses dependents to identify orphan dependents (Dependents without `PrimaryMemberSource`).
7. It saves all valid dependents.
8. The service updates `DependentCount` of all primary members in the members' list.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153420e402">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153420e408">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e402 ">
              <p style="margin-bottom:0;">
                <code>censusId&nbsp;</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e408 ">
              <p>Required</p>
              <p>Id of the census with members to update.</p>
              <p style="margin-bottom:0;">Validates that the <code>contractId</code> belongs to the account/census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e402 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e408 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Input JSON with details for members to be updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e402 ">
              <p style="margin-bottom:0;">
                <code>contractId&nbsp;</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e408 ">
              <p>Required</p>
              <p>Id of Account's current contract.</p>
              <p style="margin-bottom:0;">Validates that the plans of each member is part of the contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e402 ">
              <p style="margin-bottom:0;">
                <code>onlySaveMembersWithValidProducts</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e408 ">
              <p>Boolean</p>
              <p style="margin-bottom:0;">If true, new members without entries in <code>GroupCensusMemberPlan</code> are deleted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e402 ">
              <p style="margin-bottom:0;">
                <code>duplicateKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e408 ">
              <p>Optional</p>
              <p>List of fields for <code>MemberKey</code> generation to identify existing members.</p>
              <p style="margin-bottom:0;">Default fields in the list: <code>FirstName</code>, <code>Lastname</code>, <code>Email</code>, <code>GroupCensusId</code>. </p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153420e572">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153420e575">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">No <code>censusId</code> </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">The service returns an error: <code>Specify a censusId.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">
              <p style="margin-bottom:0;">No census input JSON</p>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">
              <p style="margin-bottom:0;">The service returns an error: <code>The census input is missing.</code> </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 "><code>PrimaryMemberSource</code> value provided to primary member</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">The service returns an error: <code>The PrimaryMemberSource must be null for primary members.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d153420e572 "><code>headers</code> is missing in Input census </td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d153420e575 ">The service returns an error: <code>The header node is missing in the census input.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 "><code>members</code> is missing in Input census</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">The service returns an error: <code>The members node is missing in the census input.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">For Orphan dependents (The dependents without <code>PrimaryMemberSource</code> or <code>PrimaryGroupCensusMemberId</code>)</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">The service returns an error: <code>Dependent has no primary member.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">
              <p style="margin-bottom:0;">No contractId or invalid contractId</p>
            </td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">
              <p style="margin-bottom:0;">The service updates no member plan. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">Invalid <code>ContractGroupPlanId</code> for the contract specified</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">
              <p>The service creates no member plan.</p>
              <p>If <code>onlySaveMembersWithValidProducts</code> is true and the member is new, the service does the following:</p>
              <ul>
                <li>Deletes the member with no valid plans. </li>

                <li>Creates a member if it has at least one valid plan.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d153420e572 ">Invalid <code>ContractGroupPlanId</code> for the member (due to opt-out)</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d153420e575 ">
              <p>Member plan is not created</p>
              <p>If <code>onlySaveMembersWithValidProducts</code> is true and the member is new, the service does the following:</p>
              <ul>
                <li>Deletes the member with no valid plans. </li>

                <li>Creates a member if it has at least one valid plan.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">The primary member opts out of a product type</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">
              <p><code>IsOptOutAllPlans</code> takes precedence, followed by <code>OptOutPlanTypes</code> </p>
              <ul>
                <li>If <code>IsOptOutAllPlans</code> = true, the service doesn't create a member plan even if you specify a product for enrollment.</li>

                <li>If <code>IsOptOutAllPlans</code> = false and a product is specified for member enrollment, but its product type is the same as the opt-out entry, then the service doesn't creates a member plan. </li>

              </ul>
              <p style="margin-bottom:0;">If the primary member opts out of a product type, the dependents also opt out of that product type. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e572 ">Dependent member opts out of a product type</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d153420e575 ">
              <p><code>IsOptOutAllPlans</code> takes precedence, followed by <code>OptOutPlanTypes</code> </p>
              <ul>
                <li>If <code>IsOptOutAllPlans</code> = true, the service doesn't create a member plan even if you specify a product for enrollment.</li>

                <li>If <code>IsOptOutAllPlans</code> = false and a product is specified for member enrollment, but if its product type is the same as the opt-out entry, the service doesn't create a member plan. </li>

              </ul>
              <p>If the primary member opts out of a product type, the dependents also opt out of that product type. </p>
              <p style="margin-bottom:0;">If <code>IsOptOutAllPlans</code> = true for a primary member, the same output is applicable for the associated dependents. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's what the format looks like for the input JSON:

```
{
  "census": {
    "headers": [
      {
        "type": "STRING",
        "label": "Last Name",
        "fieldId": "",
        "name": "Lastname"
      },
      {
        "type": "STRING",
        "label": "First Name",
        "fieldId": "",
        "name": "FirstName"
      },
      {
        "type": "DOUBLE",
        "label": "FTE",
        "fieldId": "",
        "name": "FullTimeEquivalent"
      },
      {
        "type": "PICKLIST",
        "label": "Gender",
        "fieldId": "",
        "name": "Gender"
      },
      {
        "type": "DATE",
        "label": "Birthday",
        "fieldId": "",
        "name": "Birthdate"
      },
      {
        "type": "PICKLIST",
        "label": "Relationship To Primary",
        "fieldId": "",
        "name": "RelationshipToPrimaryMember"
      },
      {
        "type": "BOOLEAN",
        "label": "Is Opt-out All Plans",
        "fieldId": "",
        "name": "IsOptOutAllPlans"
      },
      {
        "type": "MULTIPICKLIST",
        "label": "Opt-Out Plan Types",
        "fieldId": "",
        "name": "OptOutPlanTypes"
      },
      {
        "type": "ENTITYID",
        "label": "Account",
        "fieldId": "",
        "name": "AccountId"
      },
      {
        "type": "EMAIL",
        "label": "Email",
        "fieldId": "",
        "name": "Email"
      },
      {
        "type": "STRING",
        "label": "Primary Member Identifier",
        "fieldId": "",
        "name": "PrimaryMemberSource"
      },
      {
        "type": "STRING",
        "label": "Member Identifier",
        "fieldId": "",
        "name": "SourceSystemIdentifier"
      },
      {
        "type": "ENTITYID",
        "label": "Contract Group Plan",
        "fieldId": "",
        "name": "ContractGroupPlanId"
      }    
    ],
    "members": [
      {
        "MemberKey": "cd64a62573825ee11b87ce91110aa576",
        "Lastname": "KoffinsUpdated",
        "FirstName": "RajUpdated",
        "FullTimeEquivalent": 1,
        "Gender": "Male",
        "Birthdate": "1965-10-13",
        "SourceSystemIdentifier": "1.primary",
        "PrimaryMemberSource": null,
        "Email": "testrajUpdated@mail.com",
        "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ"      
      },
      {
        "MemberKey": "f2f8735bbb66b3f7d7b2bae794c00650",
        "Lastname": "Koffins",
        "FirstName": "KrisUpdated",
        "Gender": "Male",
        "Birthdate": "2010-05-13",
        "RelationshipToPrimaryMember": "Child",
        "SourceSystemIdentifier": "1.child",
        "PrimaryMemberSource": "1.primary",
        "Email": "testkrisUpdated@mail.com",
        "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ"      
      },
      {
        "Lastname": "WarnerUpdated",
        "MemberKey": "5a5bc4e3c05cf461a65a2d7fdc0ab8e0",
        "FirstName": "Christopher",
        "FullTimeEquivalent": 0.75,
        "Gender": "Male",
        "Birthdate": "1985-10-13",
        "SourceSystemIdentifier": "2.primary",
        "PrimaryMemberSource": null,
        "Email": "testchristopherUpdated@mail.com",
        "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ"
      },
      {
        "Lastname": "WarnerUpdated",
        "MemberKey": "157b2052fc732d8261984c2922a3261b",
        "FirstName": "Steph",
        "Gender": "Male",
        "Birthdate": "1985-10-13",
        "RelationshipToPrimaryMember": "Spouse",
        "SourceSystemIdentifier": "2.spouse",
        "PrimaryMemberSource": "2.primary",
        "Email": "teststephUpdated.com",
        "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ"
      }
    ]
  }
}
```

## Output JSON

The service returns success message if the flow is completed, else it returns the error in case of any exceptions.

- `censusMemberIds`: The list of `GroupCensusMemberIds` of saved members. ​ ​ ​
- errors: The list of members with errors. Each list item consists of input member data and error.
- `​ ​ ​ relatedFieldsUpdateSuccessCount`: Number of primary members for whom the `DependentCount` is updated by service.
- ​ ​ ​ `relatedFieldsUpdateErrorCount`: Number of primary members for whom the `DependentCount` updation returns errors. ​ ​ ​
- `relatedFieldsUpdateErrors`: The list of errors returned while updating `DependentCount` of primary members.
- `memberPlanIds`: The list of successfully inserted `GroupCensusMemberPlanIds`.

```
{
  "result": "success",
  "relatedFieldsUpdateErrors": [],
  "relatedFieldsUpdateErrorCount": 0,
  "relatedFieldsUpdateSuccessCount": 2,
  "errors": [
    {
      "error": "[Email]: INVALID_EMAIL_ADDRESS - Email: invalid email address: teststephUpdated.com",
      "Birthdate": "1985-10-13",
      "Gender": "Male",
      "Lastname": "WarnerUpdated",
      "RelationshipToPrimaryMember": "Spouse",
      "MemberKey": "157b2052fc732d8261984c2922a3261b",
      "SourceSystemIdentifier": "2.spouse",
      "FirstName": "Steph",
      "Email": "teststephUpdated.com",
      "PrimaryMemberSource": "2.primary",
      "ContractGroupPlanId":"a4D4P000000hbjSUAQ;a4D4P000000hbjSUAQ"
    }
  ],
  "censusMemberIds": [
    "0r6RO00000005pZYAQ",
    "0r6RO00000005paYAA",
    "0r6RO00000005pbYAA"
  ],
  "memberPlanIds":[
    "a4B4P000006jKsMUAU",
    "a4B4P000006jKsNUAU",
    "a4B4P000006jKsOUAU",
    "a4B4P000006jKsPUAU",
    "a4B4P000006jKsQUAU",
    "a4B4P000006jKsRUAU"
  ],
  "errorCode": "INVOKE-200",
  "error": "OK"
}
```