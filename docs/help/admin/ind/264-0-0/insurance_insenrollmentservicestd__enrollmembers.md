---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97e2ce7296e781e841662695bdae6bd87f3cf33cce5c96228bcaf2caf5adf809
title: InsEnrollmentServiceStd:enrollMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestd__enrollmembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 730bfdc8730dc52a70ad342d3963c31262b5f3c6c5fe71c4fce4db4a8c605192
description: Use this service to enroll census members into their selected plans.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:enrollMembers

Use this service to enroll census members into their selected plans.

Class: ​`InsEnrollmentServiceStd`​​ ​

Method: `enrollMembers`

## How It Works

1. The service first queries for Group Census Members either a) using all members for a given ​`groupCensusId​` or b) using only the members specified in the ​`groupCensusMembersIds`​​ list.
2. It then searches for pre-enrolled plans linked to each member in the ​`GroupCensusMemberPlan`​​. ​
3. The product plans for each member are returned.
4. If the product is a part of `contract` and `contractGroupPlans`, the service creates an `InsurancePolicy`, and the `InsurancePolicyCoverages` for the coverage items specified in the plan.
5. You can create ​Person Accounts​​ for the group census members in the given group census. To support the Person Account flow: ​
    
    1. If `accountIds` (retrieved from the `GroupCensusMember`) are available, then the service uses `AccountId` as `InsurancePolicy.NameInsured` and creates `InsurancePolicyParticipants`, `PrimaryParticipantAccountId` and `RelatedParticipantAccountId`.
    2. ​ If ​`accountI`d​ is null, the service uses ​`groupAccountId`​ as ​I`nsurancePolicy.NameInsured​` and `​contactId`​ as `​InsurancePolicyParticipants`​​, ​`PrimaryParticipantContactId`​, and ​`RelatedParticipantContactId​​`. ​ ​ ​
6. The service creates an Insurance Policy only for primary members and not their dependents. It creates the dependent information in a separate object called ​`InsurancePolicyParticipants​​`. A record is also created for the Primary member. The service associates these records to the Insurance Policies. `InsurancePolicyParticipant`, `primaryParticipantAccountId` and `relatedParticipantAccountId` fields are also populated using the `AccountId` field of the group census member and similarly Contact fields when `AccountId` is null.
7. Insurance Policy Coverages
    
    1. If a member is enrolled for an optional coverage during member enrollment, the service creates a separate
        
        `InsurancePolicyCoverage` record corresponding to each enrolled optional coverage. The `InsurancePolicyCoverage` record stores the enrolled `InsuredPolicyParticipantId`.
    2. For mandatory coverages, there is a single `InsurancePolicyCoverage` record for a family per product. ​
8. Insurance Policy Premium
    1. If `saveMemberPremium` is True, the `InsurancePolicyParticipant` records include the `StandardPremiumAmount` value of a policy.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        The calculation procedure must be configured to set the **memberPremium** amount field with the **Include in Calculation Output** checked.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40787e246">Option​</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40787e249">​Description​</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">​​​<code>groupCensusMemberIds</code>​​​</td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>​Required if ​​<code>groupCensusId</code>​​ isn't used.​</p>
              <p style="margin-bottom:0;">IDs (comma-separated) of the specific group census members to be enrolled.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">​​​<code>groupCensusId​​​</code> </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>Required if ​​<code>groupCensusMemberIds</code>​​ isn't used.​</p>
              <p style="margin-bottom:0;">The ID of the group census containing all census members to be enrolled.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">​​​<code>contractId​​​</code> </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>Required.​</p>
              <p style="margin-bottom:0;">The ID of the contract that the members belong to and the plans that they are enrolled in. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">
              <code>​​​dependentRoleName​​​</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>The ​Role​ field in ​<code>InsurancePolicyParticipant</code>​ sets with this value for all dependents. For this scenario, the field value of ​<code>RelationshipToInsured</code>​​ is based on what is passed from the <code>GroupCensusMember</code>, for example - Spouse, Child, Parent. ​</p>
              <p style="margin-bottom:0;">The default value is ​Member​​. ​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">
              <code>isBatchMode</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>Used to create policies asynchronously.</p>
              <p style="margin-bottom:0;">Default value is <code>true</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 "><code>​​​primaryRoleName</code>​​​</td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p style="margin-bottom:0;">The ​Role​ field in <code>​InsurancePolicyParticipant​​</code> sets with this value for primary members. The field value of ​<code>RelationshipToInsured</code>​​ is Self in this scenario.​</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e246 ">
              <code>saveMemberPremium</code>
            </td>

            <td data-label="​Description​" class="slds-cell-wrap" style="vertical-align:top;" headers="d40787e249 ">
              <p>Indicates if the policy premium amount must be set for all <code>InsurancePolicyParticipant</code> records. </p>
              <p>If the value is true, the policy member premium is stored in the field <code>TotalStandardAmount</code> of the object <code>InsurancePolicyParticipant</code> for all the associated Insurance Policy Participants of a policy. </p>
              <p style="margin-bottom:0;">The default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Output JSON

The service returns the list of policies. ​

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><code>​​​policyIds​​​</code></td><td class="slds-cell-wrap" style="vertical-align:top;">​​​InsurancePolicy​​ record ID.</td></tr></tbody></table>

```
{
   "policyIds":[
      "0036F00002Q4wlSQAR",
      "0036F00002Q4wlSQAQ"
   ]
}
```