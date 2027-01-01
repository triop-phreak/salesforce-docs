---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 978052a4d2783f85748484605cc31ad422dccee75719ee2dde9fbc1de8690dd7
title: InsEnrollmentServiceStd:enrollNewHires
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestdenrollnewhires.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollnewhires.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f2ae0d8f8a306400782d4e6b118e9278e390e79bf313fa54615bc86f023a359
description: Enroll new census members into their selected plans in the middle of a contract term.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:enrollNewHires

Enroll new census members into their selected plans in the middle of a contract term.

Class: `InsEnrollmentServiceStd`

Method: `enrollNewHires`

**Scenario**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e59">groupCensusID</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e62">contractID</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e65">groupCensusMemberIds</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e68">primaryRoleName</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e71">dependentRoleName</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="groupCensusID" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d389833e59 ">groupCensusID1</td>

          <td data-label="contractID" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d389833e62 ">ctrlD1</td>

          <td data-label="groupCensusMemberIds" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e65 ">censusMemberPrimary1</td>

          <td data-label="primaryRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e68 ">PolicyHolder</td>

          <td data-label="dependentRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e71 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="groupCensusMemberIds" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e65 ">censusMemberDependent1</td>

          <td data-label="primaryRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e68 ">&nbsp;</td>

          <td data-label="dependentRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e71 ">Member</td>

        </tr>
        <tr class="">
          <td data-label="groupCensusMemberIds" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e65 ">censusMemberDependent2</td>

          <td data-label="primaryRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e68 ">&nbsp;</td>

          <td data-label="dependentRoleName" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e71 ">Member</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e136">policyID</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e139">coverage</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e142">PolicyParticipant</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e145">policyParticipant.role</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="policyID" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d389833e136 ">policyID101</td>

          <td data-label="coverage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d389833e139 ">coverage1, coverage2</td>

          <td data-label="PolicyParticipant" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e142 ">censusMemberPrimary1</td>

          <td data-label="policyParticipant.role" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e145 ">self</td>

        </tr>
        <tr class="">
          <td data-label="PolicyParticipant" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e142 ">censusMemberDependent1</td>

          <td data-label="policyParticipant.role" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e145 ">spouse</td>

        </tr>
        <tr class="">
          <td data-label="PolicyParticipant" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e142 ">censusMemberDependent2</td>

          <td data-label="policyParticipant.role" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e145 ">child</td>

        </tr>
      </tbody>
    </table>

## How It Works

1. The service searches for Group Census Members:
    1. Either all members for a given `groupCensusId` or
    2. Only those members specified in the `groupCensusMemberIds` list.
2. Each primary `groupCensusMemberIds` of the group census should have the `PolicyStartDate` field mapped. The `PolicyStartDate` should fall in between the Contract Start Date and Contract End Date.
    1. If any of the primary `groupCensusMemberIds` doesn't have the `PolicyStartDate` populated the service throws an error with a list of `groupCensusMemberIds` and a message: "Specify a valid date for `PolicyStartDate`."
    2. If any of the primary `groupCensusMemberIds` has a `PolicyStartDate` that doesn't fall between the Contract Start Date and Contract End Date the service throws an error with a list of `groupCensusMemberIds` and a message: '"Specify a `PolicyStartDate` that's within the ContractStartDate and ContractEndDate."
3. Once the service verifies all primary census members have the `PolicyStartDate` information it searches for the pre-enrolled plans linked to each member in the `GroupCensusMemberPlan`.
4. The plan's products for each member are returned.
5. If the product is eligible (it's a part of a `Contract` and `ContractGroupPlans`), an Insurance Policy is created.
6. Insurance Policy Coverages (`InsurancePolicyCoverages`) are created for the coverage items specified in the plan.
7. Person accounts can be created for the group census members in the group census. To support the Person Account flow, this service goes through group census members to do below things:
    1. If `AccountIds` (retrieved from the `GroupCensusMember`) are available the service uses `AccountId` as `InsurancePolicy.NameInsured` and creates `InsurancePolicyParticipants' PrimaryParticipantAccountId` and `RelatedParticipantAccountId`.
    2. If `AccountId` is null, the service uses the `groupAccountId` as `InsurancePolicy.NameInsured` and `contactId` as `InsurancePolicyParticipants' PrimaryParticipantContactId` and `RelatedParticipantContactId`.
8. An Insurance Policy is created only for a primary member, not their dependent. The dependent details in the Insurance Policies are stored as:
    1. The dependent information is created in a separate object called `InsurancePolicyParticipants`. A record is also created for the primary member. The service associates these records to the Insurance Policies.
    2. Insurance Policy Participant's (`InsurancePolicyParticipant`) `primaryParticipantAccountId` and `relatedParticipantAccountId` fields are also populated using the `AccountId` field of the group census member and Contact fields when `AccountId` is null.
9. The Insurance Policy's effective date will be same as the `PolicyStartDate` of the primary member.
10. The Insurance Premium will be prorated based on the number of days the member is enrolled for within the contract term. For example: the total premium from the rating :16.00. Contract duration: 365 days (Start date: 10-jan-2023 to End date: 9-jan-2024)Member's policy start date : 28-Feb-2023Total days for the new hire in the contract: 316Prorated premium: 16\* (316/365) = 13.85
11. Insurance Policy Coverages:
    1. If a family member enrolls for an optional coverage during member enrollment, a separate `InsurancePolicyCoverage` record corresponds to each and every enrolled optional coverage. Each `InsurancePolicyCoverage` record corresponding to optional coverages stores the enrolled Insurance Policy Participant in the `vlocity_ins_fsc__InsurancePolicyParticipantId__c` field on the `InsurancePolicyCoverage` object.
    2. There's a single `InsurancePolicyCoverage` record for mandatory coverages for a family per product.
12. Insurance Policy Premium: If `saveMemberPremium` is set to `true`, the `InsurancePolicyParticipant` records contain the `StandardPremiumAmount` value of the policy. This amount is prorated (and is calculated the same way as the Insurance Premium in step 10).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Configure the expression set or calculation procedure to set the member level premium amount to a `memberPremium` field the Include in Calculation output option set to true.

Configure the rating procedure to pass the effective dates as options into the expression set or calculation procedure.

- Key for the expression set or calculation procedure remote option : `effectiveDate`
- Value for the expression set or calculation procedure remote option: `%options:effectiveDate%`
- What it does: This value is passed in as an option to the `InsProductService:getRatedProduct` service by this Integration Procedure. This data is used to pull the correct versions of the expression set or calculation procedure and matrices the Integration Procedure uses for rating.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e446">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d389833e449">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>contractId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Required. </p>
              <p style="margin-bottom:0;">The ID of the contract that the members belong to and the plans that they will be enrolled in <code>contractId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>dependentRoleName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Optional.</p>
              <p>Default value is <code>Member</code>.</p>
              <p style="margin-bottom:0;">The <code>Role</code> field in <code>InsurancePolicyParticipant</code> will follow this value for dependents. The <code>RelationshipToInsured </code> field will be Spouse, Child, Parent, etc based on what is passed from the <code>GroupCensusMember</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>groupCensusId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Required if not using <code>groupCensusMembersIds</code>.</p>
              <p style="margin-bottom:0;">The ID of the census that contains all census members for enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>groupCensusMemberIds</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Required if not using <code>groupCensusId</code>.</p>
              <p style="margin-bottom:0;">A list of IDs of specific census members for enrollment, separated by commas.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>isBatchMode</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Optional.</p>
              <p>Default value is <code>true</code>.</p>
              <p style="margin-bottom:0;">Creates policies asynchronously.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>primaryRoleName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Default value is <code>PolicyHolder</code>. The <code>Role</code> field in <code>InsurancePolicyParticipant</code> follows this value for primary members. The <code>RelationshipToInsured </code>field is Self for this case.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e446 ">
              <code>saveMemberPremium</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d389833e449 ">
              <p>Optional.</p>
              <p>Default Value is <code>false</code>.</p>
              <p>The value indicates the policy premium amount to be set for all <code>InsurancePolicyParticipant</code> records.</p>
              <p style="margin-bottom:0;">If the value is <code>true</code>, the policy member premium is stored in the T<code>otalStandardAmount</code> field of the <code>InsurancePolicyParticipant</code> object for all the associated Insurance Policy Participants of a policy.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
   "Input": {
    "groupCensusId": "0rfRO00000005OUYAY",
    "contractId": "800RO000000WG4mYAG"
  },
  "Options":{
    "isBatchMode":false
  }
 }
```

## Output JSON

Here's the sample output JSON:

```json
{
   "policyIds":[
      "0036F00002Q4wlSQAR",
      "0036F00002Q4wlSQAQ"
   ]
}
```