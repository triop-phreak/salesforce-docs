---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c131adc1bf0ec9237e914151b3d44ae00c0b31094fac1aa1fcb9ddf6c04c0b6
title: InsEnrollmentServiceStd:enrollMembersAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestdenrollmembersasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b49fc440a5f547d2d6a5a2fc825395e5be79acfa357deb0441964e7c07089eb
description: Use this service to enroll large groups of members.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd:enrollMembersAsync

Use this service to enroll large groups of members.

Class: `InsEnrollmentServiceStd`

Method: `enrollMembersAsync`

## How It Works

1. This service determines the unique plans that members are subscribed to, using the groupCensusID and contractId that are provided as inputs.
2. The service creates batch jobs for each unique plan and runs the flow configured in the batch to create the policies.
3. The service creates person accounts, contacts, or portal users depending on the flow configuration and data included in GroupCensusMember:
    
    1. If GroupCensusMember includes AccountIds and the flow contains **Create Person Accounts from Group Census Members**, the service:
        
        1. creates person accounts for InsurancePolicyParticipant.PrimaryParticipantAccountId and RelatedParticipantAccountId.
        2. fills in InsurancePolicy.NameInsured with the AccountId
    2. If GroupCensusMember does not include AccountIds and the flow contains **Create Contacts from Group Census Members**, the service:
        
        1. creates contacts for InsurancePolicyParticipant.PrimaryParticipantContactId and RelatedParticipantContactId.
        2. fills in InsurancePolicy.NameInsured with the groupAccountId
    3. If the flow contains **Create Users from Group Census Members**, the service:
        
        1. creates portal users for InsurancePolicyParticipant.PrimaryParticipantContactId and RelatedParticipantContactId
        2. fills in InsurancePolicy.NameInsured with the groupAccountId
4. The service creates Insurance Policy Coverages (_InsurancePolicyCoverages_) for the coverage items specified in the plan, for the primary member only.
5. The service creates Insurance Policy Participant records for the primary member and each dependent, attaching them to the related Insurance Policy Coverage records.
6. Insurance Policy Coverages:
    
    1. The service creates one InsurancePolicyCoverage record for mandatory coverage for a family per product.
    2. The service creates an InsurancePolicyCoverage record for each enrolled optional coverage per family member. Each of these InsurancePolicyCoverage records stores the enrolled Insurance Policy Participant in InsurancePolicyCoverage.InsurancePolicyParticipantId.
7. Insurance Policy Premium:
    
    1. If saveMemberPremium is True, the InsurancePolicyParticipant records contain the
        
        **StandardPremiumAmount** value of a policy**.**
8. If isNewHire is true, the Insurance Premium is prorated based on the number of days the member is enrolled within the contract term.
    1. Example:
        
        1. Total premium from the rating:16.00
        2. Contract duration: 365 days (Start date: 10-Jan-2023 to End date: 9-Jan-2024)
        3. Member's policy start date : 28-Feb-2023
        4. Total days for the new hire in the contract: 316
        5. Prorated premium: 16\* (316/365) = 13.85
    2. The effective date of the policy will be equal to the 'PolicyStartDate' of the primary member.
9. If the rating type in the products is expression sets:
    
    1. The Contract Start Date is used to determine the correct expression sets and decision matrix for rating.
10. Once the enrollment process completes, the user receives a success or failure notification.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147881e255">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147881e258">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e255 ">
              <code>userInputs</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e258 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The set of input data the rating procedure uses to get the price of the product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e255 ">
              <code>additionalInputs</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e258 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Serialised key-value map of additional inputs used for product rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e255 ">
              <code>flowVariables</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e258 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Key-value map of any additional inputs to be send to the flow.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147881e328">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147881e331">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>groupCensusId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the Group Census containing the members to the enrolled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>contractId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the Contract that the members belong to and the plans that they will be enrolled in.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>batchName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The name of the batch configuration. The default value is Insurance Enrollment.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>saveMemberPremium</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Indicates if the policy premium amount should be set for all InsurancePolicyParticipant records. If true, the policy member premium is stored in InsurancePolicyParticipant.TotalStandardAmount for all Insurance Policy Participants of a policy. The default is false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>isNewHire</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">If true, prorates the premium based on the number of days the member is enrolled in the contract term. The default is false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>matchingKeysList</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p style="margin-bottom:0;">Required if create account or create contact invocable action is used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>recordTypeName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The name of the record type to use when creating person accounts. Used for create account invocable action.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>profileId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The ID of the profile to use to create the user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>timezoneSidKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The time zone SID key to use to create the user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>localeSidKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The SID key of the locale to use to create user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>emailEncodingKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The email encoding key to use to create the user records. For example, ISO-8859-1 or UTF-8.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>languageLocaleKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Required if create portal user invocable action is used.</p>
              <p style="margin-bottom:0;">The email encoding key to use to create the user records. For example, ISO-8859-1 or UTF-8.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e328 ">
              <code>inputKeysList</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147881e331 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">A comma-delimited list of input keys from the rating inputs to use to include in the individual rating results.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
  "userInputs": {"ratingType": "Enrollment"},
}
```

## Output JSON

Here's the sample output JSON:

```json
{  
  "asyncBulkRequestId": "8zk9f00000Q5jUEHNS"
}
```