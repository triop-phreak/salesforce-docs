---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60846c2e7dae43a765ef7bf79de79084c07077f6c80bfe0773bfbcc1b113cc9
title: InsEnrollmentServiceStd:enrollFamily
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestd_enrollfamily.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_enrollfamily.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32b233629ac8dadcb95c612a1c65e29960b909e2e8dc7807130a06710fc2df11
description: ​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:enrollFamily

​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Employees or customer community users are not expected to create portal users for their respective dependents. Hence, don’t include Create User invocable action in the flow that's provided as input.

Class: `InsEnrollmentServiceStd`

Method: `enrollFamily`

## How it Works

1. The service first validates input data to verify:
    1. Required request data is provided.
    2. The provided `flowName` and its version are valid and active.
    3. The provided `primaryMemberId` is valid and there is a record matching for a given `primaryMemberId` and `censusId`.
    4. The provided `contractId` or `rootPlanId` is valid or the `contractGroupPlan` of the provided `rootPlanId` is associated with the provided `contractId`.
    5. The enrollment status is completed for the provided `rootPlanId` and `primaryMemberId` in the `GroupCensusMemberPlan` table.
    6. There's a record associated with the specified `rootPlanId` and `primaryCensusMemberId`.
2. If the input data is valid, the service calls the enrollment flow.
3. The enrollment flow creates Insurance Policies, Insurance Policy Participants, and Insurance Policy Coverages.
4. The service returns Policy ID in case of successful execution.
5. The service returns errors with error details in case of any validation or enrollment flow execution errors.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107797e154">OPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107797e157">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>flowName</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Name of the enrollment flow used for individual enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>groupCensusId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of the group census that contains all census members of the family to be enrolled..</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>contractId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the contract that the members belong to and the plans that they'll be enrolled in.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>primaryMemberId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the primary member to be enrolled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>rootPlanId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p style="margin-bottom:0;">​ID of the root contract group plan of the enrollment product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>isProrated</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If <code>true</code>, premium calculation for the member is prorated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>isSaveMemberPremium</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Indicates if the policy premium amount must be set for all InsurancePolicyParticipant records. If <code>true</code>, the policy member premium is stored in InsurancePolicyParticipant.TotalStandardAmount for all Insurance Policy Participants of a policy. The default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>userInputs</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The set of input data the rating procedure uses to get the price of the product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>additionalInputs</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Serialised key-value map of additional inputs used for product rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>matchingKeysList</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required</p>
              <p>A comma-separated fields of Account object to use for duplicate detection against existing Account records if personAccount is enabled in an org.</p>
              <p style="margin-bottom:0;">A comma-separated fields of Contact object to use for duplicate detection against existing Contact records if personAccount is not enabled in an org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>inputKeysList</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">A comma-delimited list of input keys from the rating inputs to use to include in the individual rating results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>emailEncodingKey</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The email encoding key to use to create the user records. For example, ISO-8859-1 or UTF-8.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>languageLocaleKey</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Required if create portal user invocable action is used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>localeSidKey</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The SID key of the locale to use to create user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>timezoneSidKey</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The time zone SID key to use to create the user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="OPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e154 ">
              <code>profileId</code>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d107797e157 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The Id of the Profile record that should be associated with the User record.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{

'flowName': 'Individual_Enrollment',
'groupCensusId':'0rfSG00000003fRYAQ',
'contractId':'800RN000000jyCRYAY',
'primaryMemberId':'0r6SG0000000j1xYAA',
'rootPlanId':'0rgRN0000000320YAA',
'isProrated': true,

'isSaveMemberPremium':true,
'emailEncodingKey':'ISO-8859-1',
'languageLocaleKey':'en_US',
'localeSidKey':'en_US',
'timezoneSidKey':'America/Los_Angeles',
'profileId':'00eSG00000120ug',

'userInputs':{"ratingType": "Enrollment"},

'additionalInputs':{"mergeList": "true", "includeOptionalCovSelectFlag":true}

'matchingKeysList':'FirstName,LastName',

'inputKeysList':'aggByKey,primaryMember,groupCensusMemberId'

}
```

## Output JSON

Here's the sample output JSON:

`{        policyId:'0YTB00000000hrfOAA'  }`

## Output JSON for Errors

Here's the sample error output JSON:

```json
{
     "errors":[
                        {
                             "error":"already enrolled",
                             "rootPlanId":"0rgRN0000000320YAA",
                             "censusMemberId":"0r6RN0000006HOJYA2"
                        },
                   ]
}
```