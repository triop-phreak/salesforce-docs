---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e466a24bb44f3b34b00fc32e0c429ecae61a9ba994de20ef0a03fcc5450688
title: InsCensusServiceStd:updateMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__updatemembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatemembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95bce165d9715677111845340473f5917ac4928511d43163aab34f7a5459dfca
description: Use this service to update the values of existing members in a census.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:updateMembers

Use this service to update the values of existing members in a census.

Class: ​`InsCensusServiceStd`​​

Method: `updateMembers`

## How It Works

1. This service takes the members from an input JSON and updates the census (as per the given `censusId`) with the new data.
2. census JSON consists of two lists - `headers` and `members`.
    
    1. `headers` is the list of fields' metadata comprising of `fieldId`, `type`, `label` and `name`. Here name is the field's API Name (with the namespace for managed package and custom fields).
    2. `members` is the list of members to be updated in the census.
3. The service looks for `updateById` field. It's a boolean field that decides the course of action for the service. The members can be updated in these two ways:
    
    1. `updateMembers` by `MemberKey`
        
        This option is applicable when `updateById` is false. The members data must have a member key.
    2. `updateMembers` by Id of `GroupCensusMember`
        
        This option is applicable when `updateById` is true. The members data must have a group census member Id.

## updateMembers by MemberKey

1. The service parses the members' data with the fields provided in `headers`. `headers` must contain all the fields' metadata used in the members' list.
2. The service separates primary members and dependent members based on `RelationshipToPrimaryMember`.
    
    1. If the members list contains primary members and dependents, the input must have `SourceSystemIdentifier` for all of the members. All the members must have a unique `SourceSystemIdentifier`. Additionally, all the dependents must have `PrimaryMemberSource` or `PrimaryGroupCensusMemberId` (If the primary member is already present in the census).
    2. If the list is a combination of primary and dependent members, then ensure every dependent member and primary member exists in members' list.
3. The service processes new `GroupClass`. If the service has `GroupClass.Name` instead of `GroupClassId`, then it fetches `GroupClass` with the name and creates a new `GroupClass` with the same name if not found.
    
    1. If the service has `GroupClass.Name`, then also include `AccountId` in the members' data.
    2. `header` for `GroupClass.Name`: `{"type":"STRING","label":"Group Class Name","fieldId":"","name":"GroupClass.Name"}`.
    3. If the given `GroupClass.Name` is invalid, an error is returned. The service takes a new parameter `quoteEffectiveDate` to validate `GroupClass`. The `GroupClass` is considered valid if:
        
        - `GroupClass` is linked to member's group account.
        - `quoteEffectiveDate` lies between `GroupClass` `StartDate` and `EndDate`. If `quoteEffectiveDate` is not provided as a parameter to the service, then this validation is skipped.
4. The services processes `PrimaryMemberSource` for dependents with `PrimaryGroupCensusMemberId`.
    
    1. If the service has both `PrimaryMemberSource` and `PrimaryGroupCensusMemberId`, then service considers `PrimaryGroupCensusMemberId` as source and updates `PrimaryMemberSource` of dependent to contain `SourceSystemIdentifier` of primary.
5. The service saves all Primary Members first.
6. It parses dependents to identify orphan dependents (Dependents without `PrimaryMemberSource`).
7. It saves all valid dependents.
8. The service updates `DependentCount` of all primary members in the members' list.

## updateMembers by Id

1. The service parses the members' data with the fields provided in `headers`. `headers` must contain all the fields' metadata used in the members list.
2. `members` data must have Id. If the Id is not found in member data, then the service throws an error.
3. The service processes new `GroupClass`. If the service has `GroupClass.Name` instead of `GroupClassId`, then it fetches `GroupClass` with the name and creates a new `GroupClass` with the same name if not found.
    
    1. If the service has `GroupClass.Name`, then also include `AccountId` in the members' data.
    2. `header` for `GroupClass.Name`: `{"type":"STRING","label":"Group Class Name","fieldId":"","name":"GroupClass.Name"}`.
4. The service processes `PrimaryGroupCensusMemberId` for dependents with `PrimaryMemberSource`.
    
    1. If you provide `PrimaryMemberSource`, then the service also updates `PrimaryGroupCensusMemberId`.
5. The services processes `PrimaryMemberSource` for dependents with `PrimaryGroupCensusMemberId`.
    
    1. If the service has both `PrimaryMemberSource` and `PrimaryGroupCensusMemberId`, then service considers `PrimaryGroupCensusMemberId` as source and updates `PrimaryMemberSource` of dependent to contain `SourceSystemIdentifier` of primary.
6. The service saves all members including dependents.
7. The service doesn't identify orphan dependents.
8. The service updates `DependentCount` of all primary members in the members' list.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319004e539">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319004e545">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e539 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e545 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the census with members to update.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e539 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e545 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Input JSON with details for members to be updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e539 ">
              <code>updateById</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e545 ">
              <p>Optional</p>
              <p>If set true, then service follows <code>updateMembers</code> by Id flow.</p>
              <p style="margin-bottom:0;">The default value is false. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319004e644">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319004e647">updateById</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319004e650">Service Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e644 ">No <code>censusId</code> </td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">true or false</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e650 ">
              <p style="margin-bottom:0;">The service returns an error: <code>Specify a censusId.</code> </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e644 ">No census input JSON</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">true or false</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>The census input is missing.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e644 ">The value of <code>PrimaryMemberSource</code> provided to primary member</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">false</td>

            <td data-label="Service Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>The PrimaryMemberSource must be null for primary members.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e644 "><code>headers</code> is missing in Input census</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">true or false</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>The header node is missing in the census input.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e644 "><code>members</code> is missing in Input census</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">true or false</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>The members node is missing in the census input.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e644 ">For orphan dependents (The dependents with no PrimaryMemberSource or PrimaryGroupCensusMemberId)</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">false</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>Dependent has no primary member.</code> </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e644 ">Id is missing in members' data</td>

            <td data-label="updateById" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e647 ">true</td>

            <td data-label="Service Output" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" headers="d319004e650 ">The service returns an error: <code>Specify Id of the census member.</code> </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The input JSON includes `headers`, which lists the fields to be updated; and `members`, which lists members with their corresponding field-value pairs, including `fieldId`.

**Sample Input JSON (updateMembers By MemberKey)**

```json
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
        "Email": "testrajUpdated@mail.com"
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
        "Email": "testkrisUpdated@mail.com"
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
        "Email": "testchristopherUpdated@mail.com"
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
        "Email": "teststephUpdated.com"
      }
    ]
  }
}
```

**Sample Input JSON (updateMembers By Id)**

`{   "census": {     "headers": [       {         "type": "STRING",         "label": "Last Name",         "fieldId": "",         "name": "Lastname"       },       {         "type": "STRING",         "label": "First Name",         "fieldId": "",         "name": "FirstName"       },       {         "type": "DOUBLE",         "label": "FTE",         "fieldId": "",         "name": "FullTimeEquivalent"       },       {         "type": "PICKLIST",         "label": "Gender",         "fieldId": "",         "name": "Gender"       },       {         "type": "DATE",         "label": "Birthday",         "fieldId": "",         "name": "Birthdate"       },       {         "type": "PICKLIST",         "label": "Relationship To Primary",         "fieldId": "",         "name": "RelationshipToPrimaryMember"       },       {         "type": "BOOLEAN",         "label": "Is Opt-out All Plans",         "fieldId": "",         "name": "IsOptOutAllPlans"       },       {         "type": "MULTIPICKLIST",         "label": "Opt-Out Plan Types",         "fieldId": "",         "name": "OptOutPlanTypes"       },       {         "type": "ENTITYID",         "label": "Account",         "fieldId": "",         "name": "AccountId"       },       {         "type": "EMAIL",         "label": "Email",         "fieldId": "",         "name": "Email"       },       {         "type": "STRING",         "label": "Primary Member Identifier",         "fieldId": "",         "name": "PrimaryMemberSource"       },       {         "type": "STRING",         "label": "Member Identifier",         "fieldId": "",         "name": "SourceSystemIdentifier"       }     ],     "members": [       {         "Id":"0r6RO00000005pZYAQ",         "Lastname": "KoffinsUpdatedById",         "FirstName": "RajUpdatedById",         "Birthdate": "1965-10-13",         "Email": "testrajUpdated@mail.com"       },       {         "Id":"0r6RO00000005pbYAA",         "Lastname": "Koffins",         "FirstName": "KrisUpdatedById",         "Gender": "Male",         "Birthdate": "2010-05-13",         "RelationshipToPrimaryMember": "Child",         "Email": "testkrisUpdatedById@mail.com"       },       {         "Id":"0r6RO00000005paYAA",         "Lastname": "WarnerUpdatedById",         "FirstName": "Christopher",         "FullTimeEquivalent": 0.75,         "Gender": "Male",         "Birthdate": "1985-10-13",         "Email": "testchristopherUpdatedById@mail.com"       },       {         "Lastname": "WarnerUpdatedById",         "FirstName": "Steph",         "Birthdate": "1985-10-13",         "Email": "teststephUpdated.com"       }     ]   } }`

## Output JSON

The service returns success message if the flow is completed, else it returns the error in case of any exceptions.

- `censusMemberIds`: The list of `GroupCensusMemberIds` of saved members. ​ ​ ​
- errors: The list of members with errors. Each list item consists of input member data and error.
- `​ ​ ​ relatedFieldsUpdateSuccessCount`: Number of primary members for whom the `DependentCount` is updated by service.
- ​ ​ ​ `relatedFieldsUpdateErrorCount`: Number of primary members for whom the `DependentCount` update returns errors. ​ ​ ​
- `relatedFieldsUpdateErrors`: The list of errors returned while updating `DependentCount` of primary members.

**Sample Output JSON (updateMembers By MemberKey**)

```json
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
      "PrimaryMemberSource": "2.primary"
    }
  ],
  "censusMemberIds": [
    "0r6RO00000005pZYAQ",
    "0r6RO00000005paYAA",
    "0r6RO00000005pbYAA"
  ],
  "deletedCensusMemberIds": [],
  "errorCode": "INVOKE-200",
  "error": "OK"
}
```

**Sample Output JSON - (updateMembers By Id**)

`{   "result": "success",   "relatedFieldsUpdateErrors": [],   "relatedFieldsUpdateErrorCount": 0,   "relatedFieldsUpdateSuccessCount": 2,   "errors": [     {       "error": "Specify Id of the census member.",       "Birthdate": "1985-10-13",       "Lastname": "WarnerUpdatedById",       "FirstName": "Steph",       "Email": "teststephUpdated.com"     }   ],   "censusMemberIds": [     "0r6RO00000005pZYAQ",     "0r6RO00000005pbYAA",     "0r6RO00000005paYAA"   ],   "errorCode": "INVOKE-200",   "error": "OK" }`