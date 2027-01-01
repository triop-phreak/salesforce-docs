---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6311b32d1fc5bd36951e31e065b6b0453c2d11ff6225a43a4e8bf933bfcd7486
title: InsEnrollmentServiceStd:enrollPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestd__enrollplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb35ba0d23159f46b02a77937381432098b01625a48d961a06d41fa48d86dff3
description: Use this service to create insurance policy (InsurancePolicy) records for member's selected medical, dental, vision, and other plans.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:enrollPlans

Use this service to create insurance policy (`InsurancePolicy`) records for member's selected medical, dental, vision, and other plans.

Class: ​`InsEnrollmentServiceStd`​​

Method: `enrollPlans`

## How It Works

The service does the following:

1. The service takes the input JSON and looks for the information to create the policies (Insurance Policy).
    
      
    | defaultIsFSCOption​ | ​isFsc parameter​ | ​Output​ |
    | --- | --- | --- |
    | ​True​ | ​False​ | ​Creates Insurance Policy (​​`InsurancePolicy`​​) records​ |
    | ​False​ | ​False​ | ​Returns error message - "FSC disabled; Use old enrollPlans method to create asset Object ". ​ |
    | ​True​ | ​True​ | ​Creates Insurance Policy (​​`InsurancePolicy`​​) records​ |
    | ​False​ | ​True​ | ​Creates Insurance Policy (​​`InsurancePolicy`​​) record |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Enrollment services can either write to the Insurance Policy and related objects (Harmonized policy data model) or Asset objects (Vlocity model), depending on the ​isFsc​ parameter, and the custom setting for ​`defaultIsFSCOption` ​​. For creating asset records, use InsEnrollmentService:enrollPlans service
2. For an Insurance Policy record, the member can be represented either as a Contact or a Person Account. If the member is represented as a contact, the `Account.Id` of the enrollment contract is set as the policy's Account. When a member is represented as a Person account, the Person Account Id of member is set as the policy's Account.
    
    When a member (primary or dependent) is represented as an account and a contact both, the service uses the account representation.
3. Associates dependents to the policies as Insurance Policy Participants (​​`InsurancePolicyParticipants`​​). It creates another Insurance Policy Participant (`​InsurancePolicyParticipant​​`) for the primary member.
4. The records for ​​`InsurancePolicyParticipants​​` are populated according to these rules:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d66515e143">
                  <p style="margin-bottom:0;">Primary InsurancePolicyParticipant​</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e146">
                  <p style="margin-bottom:0;">Dependent InsurancePolicyParticipant​</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Primary InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">Primary Member Id = PersonAccount​</p>
                </td>
                <td data-label="Dependent InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">PrimaryParticipant.PrimaryParticipantAccountId = PersonAccount​PrimaryParticipant.PrimaryParticipantContactId = PersonAccount.personContactId​</p>
                </td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e146 ">
                  <p style="margin-bottom:0;">DependentParticipant.PrimaryParticipantAccountId = PersonAccount​DependentParticipant.PrimaryParticipantContactId = PersonAccount.personContactId​</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Primary InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">Primary Member Id = ContactId​</p>
                </td>
                <td data-label="Dependent InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">PrimaryParticipant.PrimaryParticipantContactId = ContactId​</p>
                </td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e146 ">
                  <p style="margin-bottom:0;">​DependentParticipant.PrimaryParticipantContactId = ContactId​</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Primary InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">Dependent Member Id = ContactId/AccountId</p>
                </td>
                <td data-label="Dependent InsurancePolicyParticipant​" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e143 ">
                  <p style="margin-bottom:0;">​The population of Primary participant records happens based on the primary member Id​. </p>
                </td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e146 ">
                  <p style="margin-bottom:0;">​The dependent member population follows the same logic as described above for primary members.​</p>
                </td>
              </tr>
            </tbody>
          </table>
5. Gets the ​`ProductId`​ from the plan and stamps ​`InsurancePolicy.ProductId`​​ to that Id.
6. Creates these relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e209">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e209 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.EffectiveDate</code>=&nbsp;<code>Contract.StartDate</code>&nbsp;or
                    the&nbsp;EffectiveStart&nbsp;in the input JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e209 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.ExpirationDate</code>&nbsp;=&nbsp;<code>Contract.EndDate</code>&nbsp;or
                    the&nbsp;EffectiveEnd&nbsp;in the input JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e209 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.ContractGroupPlanId</code>
                    =&nbsp;<code>ContractGroupPlan.Id​</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
7. The service calculates `InsurancePolicy.PolicyTerm` based on `Contract.ContractTerm`:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:100%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e286">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e286 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.PolicyTerm </code>=
                    Annual.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e286 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.PolicyTerm </code>=
                    Semi-Annual</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e286 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.PolicyTerm </code>=
                    Monthly</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Gets the `Price` key from the input JSON and creates these relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:100%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e351">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e351 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.StandardPremiumAmount</code> =&nbsp;Price</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e351 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.TermPremiumAmount​</code> =&nbsp;prorated price
                    based on the effective dates.</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Creates Insurance Policy Coverages (`InsurancePolicyCoverages`) for the coverage items.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e415">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66515e421">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e415 ">
              <p style="margin-bottom:0;">
                <code>inputKey </code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66515e421 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The key to a pre-transformed JSON structure
                that contains information the service needs.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The service takes the input JSON specified by the `inputKey`. In this example, `inputKey` = `enrollmentJson`.

The service requires:

- `contractId`: <value\>
- `Dependents`: <list of maps for contactId and relationshipType of the dependents>

This input JSON can have either a list of objects or a map because the service supports creating either one policy or multiple policies.

​​`primaryMemberId​​` can either be a person account ID or contact ID. Based on the ID type of `​primaryMemberId`​​, the service works as described earlier. ​

Similarly, for dependents, the service has ​`memberId`​ node to support both Person Account Id and Contact Id. Based on the Id type of ​`memberId`​​, the service works as described earlier.

Here's the sample input JSON:

`{ 	"enrollmentJson": {     	"dependents": [       	{         	"IsSpouse": false,         	"memberId": "001RO000003NTBtYAO",         	"LastName": "Jones",         	"FirstName": "Jean",         	"relationshipType": "Child"       	}     	],     	"coverages": {       		"records": [         	{           		"Price": "13",           		"productcode": "CI"         	}       		]     	},     	"Price": 20,     	"planId": "0rgRO000000000zYAA",     	"primaryMemberId": "001RO000003Zr0AYAS",     	"contractId": "800RO000000TFXdYAO"   } }`

## Output JSON

The service creates a list of insurance policy records.

`{   "policyIds": [     "0YTRO00000006Ar4AI"   ],   "errorMsg": "",   "assetIds": [],   "error": "OK" }`