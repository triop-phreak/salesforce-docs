---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a80baa29f22a1807537204d74749e0b34be3f34df46cb31a4be9f9b0a081a0
title: InsEnrollmentService:enrollPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservice__enrollplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aa55f9ca46e9349ec4a81462183c2cc108d5f59d1d09031fe3058dde7e288bd
description: Use this service to create policy (Asset or Insurance Policy) records for enrollee selected medical, dental, vision, and other plans.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService:enrollPlans

Use this service to create policy (Asset or Insurance Policy) records for enrollee selected medical, dental, vision, and other plans.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsEnrollmentServiceStd:enrollPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&release=264.0.0&type=5 "Use this service to create insurance policy (InsurancePolicy) records for member's selected medical, dental, vision, and other plans.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsEnrollmentService`

Method: `enrollPlans`

## How It Works for Insurance Policy Records

Enrollment services can either write to the Insurance Policy and related objects (Harmonized policy data model) or Asset objects (Vlocity model) , depending on the `isFsc` parameter, and the custom setting for `defaultIsFSCOption`. The service does the following:

1. The service takes the input JSON and looks for the information to create the policies (Insurance Policy).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Created by the Input JSON in Custom Settings > Insurance
                        Configuration Setup">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e90">
                  <p style="margin-bottom:0;">defaultIsFSCOption</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e96">
                  <p style="margin-bottom:0;">isFsc&nbsp;parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e102">
                  <p style="margin-bottom:0;">Policies Created</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e90 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e96 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e102 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e90 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e96 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e102 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e90 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e96 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e102 ">
                  <p style="margin-bottom:0;">Asset (<code>Asset</code>) records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e90 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e96 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e102 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e90 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e96 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e102 ">
                  <p style="margin-bottom:0;">Asset (<code>Asset</code>) records</p>
                </td>

              </tr>
            </tbody>
          </table>
2. For Insurance Policy record, the member can be represented either as a Contact or a Person Account. When a member (primary or dependent) is represented as an account and contact both, the service uses the account representation.
3. Associates dependents to the policies as Insurance Policy Participants (`InsurancePolicyParticipants`). It creates another Insurance Policy Participant (`InsurancePolicyParticipant`) for the primary member.
    
    The records for `InsurancePolicyParticipants` are populated according to these rules:
    
    Person Account Flow
    
    You can [create Person Accounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__createaccounts.htm&release=264.0.0&type=5 "Use this service to create Person Accounts for the members in the given census.") for the members in the given census. To support the Person Account flow:
    
    - If Primary Member is represented as a Person Account, then the member’s `Person Account Id` is set as the policy’s Account.
    - If Primary Member is represented as a Person Account, then Primary Participant Account Id of primary’s `InsurancePolicyParticipant` record is Primary member’s person account Id and Primary Participant Contact Id is `personAccount.personContactId`.
    - If Primary member of the dependent is represented as Person Account, then Primary Participant Account Id of dependent’s `InsurancePolicyParticipant` record is Primary member’s person account Id.
    - Primary Participant Contact Id of dependent’s `InsurancePolicyParticipant` record is Primary member’s `personAccount.personContactId`.
    - If dependent is represented as a Person Account, then Related Participant Account Id of dependent’s `InsurancePolicyParticipant` record is Related member’s person account Id.
    - If dependent is represented as a Person Account, then Related Participant Contact Id of dependent’s `InsurancePolicyParticipant` record is Related member’s `personAccount.personContactId`.
    
    Non-Person Account Flow
    
    - If Primary Member is represented as a Contact, then the member’s `Account.Id` is set as the policy’s Account.
    - If Primary Member is represented as a Contact, then Primary Participant Contact Id of primary’s `InsurancePolicyParticipant` record is Primary member’s Contact Id.
    - If Primary member of the dependent is represented as Contact, Primary Participant Contact Id of `InsurancePolicyParticipant` is Primary member’s contact ID.
    - if dependent is represented as Contact, Related Participant Contact Id of `InsurancePolicyParticipant` is Primary member’s contact ID.
4. Gets the `ProductId` from the plan and stamps `InsurancePolicy.ProductId` = `plan.Product2Id`.
5. Creates these relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e412">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e412 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.EffectiveDate</code>=&nbsp;<code>Contract.StartDate</code>&nbsp;or
                    the&nbsp;EffectiveStart&nbsp;in the input JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e412 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.ExpirationDate</code>&nbsp;=&nbsp;<code>Contract.EndDate</code>&nbsp;or
                    the&nbsp;EffectiveEnd&nbsp;in the input JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e412 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.ContractLineItemId__c</code>
                    =&nbsp;<code>Plan.Id</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
6. The service calculates `InsurancePolicy.PolicyTerm` based on `Contract.ContractTerm`:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e489">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e489 ">
                  <p style="margin-bottom:0;">&nbsp;ContractTerm&nbsp;= 12, InsurancePolicy.PolicyTerm=
                    Annual.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e489 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= 6,&nbsp;InsurancePolicy.PolicyTerm=
                    Semi-Annual</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e489 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= 1,&nbsp;InsurancePolicy.PolicyTerm=
                    Monthly</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e489 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= Any other value,&nbsp;InsurancePolicy.PolicyTerm=
                    Custom.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Gets the `Price` key from the input JSON and creates these relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e556">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e556 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.PremiumAmount</code> =&nbsp;Price</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e556 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.TermPremiumAmount</code> =&nbsp;prorated price
                    based on the effective dates specified in #5.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Insurance Policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e556 ">
                  <p style="margin-bottom:0;"><code>InsurancePolicy.MonthlyPremium__c</code>
                    =&nbsp;Price/ContractTerm</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Creates Insurance Policy Coverages (`InsurancePolicyCoverages`) for the coverage items.

## How It Works for Assets

1. The service takes the input JSON and looks for the information to create the policies (assets).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Created by the Input JSON in Custom Settings > Insurance
                        Configuration Setup">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e640">
                  <p style="margin-bottom:0;">defaultIsFSCOption</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e646">
                  <p style="margin-bottom:0;">isFsc&nbsp;parameter</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e652">
                  <p style="margin-bottom:0;">Policies Created</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e640 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e646 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e652 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e640 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e646 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e652 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e640 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e646 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e652 ">
                  <p style="margin-bottom:0;">Asset (<code>Asset</code>) records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e640 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e646 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e652 ">
                  <p style="margin-bottom:0;">Insurance
                    Policy&nbsp;(<code>InsurancePolicy</code>)&nbsp;records</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="defaultIsFSCOption" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e640 ">
                  <p style="margin-bottom:0;">NA</p>
                </td>

                <td data-label="isFsc&nbsp;parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e646 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Policies Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e652 ">
                  <p style="margin-bottom:0;">Asset (<code>Asset</code>) records</p>
                </td>

              </tr>
            </tbody>
          </table>
2. Associates the primary member’s `contactId` with the policy as a Contact.
3. Stamps the enrollment contract’s `accountId` as the policy’s Account.
4. Takes the `RawPriceData` key or the `RateBandTierPriceData` key from the input JSON and stamps it to the `Asset.PricingLogData__c` field.
5. Gets the `ProductId` from the plan and stamps `Asset.Product2Id` = `plan.Product2Id__c`.
6. Creates the following relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e849">
                  <p style="margin-bottom:0;">Assets</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e849 ">
                  <p style="margin-bottom:0;"><code>Asset.EffectiveDate__c</code>&nbsp;=&nbsp;<code>Contract.StartDate</code>&nbsp;or
                    the&nbsp;EffectiveStart&nbsp;in the input
                    JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e849 ">
                  <p style="margin-bottom:0;"><code>Asset.ExpirationDate__c</code>&nbsp;=&nbsp;<code>Contract.EndDate</code>&nbsp;or
                    the&nbsp;EffectiveEnd&nbsp;in the input
                    JSON.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e849 ">
                  <p style="margin-bottom:0;"><code>Asset.BenefitPlanId__c</code>&nbsp;=&nbsp;<code>Plan.Id</code></p>
                </td>

              </tr>
            </tbody>
          </table>
7. The service calculates `Asset.Term__c` based on `Contract.ContractTerm`:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e924">
                  <p style="margin-bottom:0;">Assets</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e924 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= 12,&nbsp;Asset.Term__c&nbsp;= Annual.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e924 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= 6,&nbsp;Asset.Term__c = Semi-Annual</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e924 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= 1,&nbsp;Asset.Term__c = Monthly</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e924 ">
                  <p style="margin-bottom:0;">ContractTerm&nbsp;= Any other value,&nbsp;Asset.Term__c&nbsp;=
                    Custom.</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Gets the `Price` key from the input JSON and creates these relationships:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e991">
                  <p style="margin-bottom:0;">Assets</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e991 ">
                  <p style="margin-bottom:0;"><code>Asset.StandardPremium__c</code> =&nbsp;Price</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e991 ">
                  <p style="margin-bottom:0;"><code>Asset.TotalPremiumTerm__c</code> =&nbsp;prorated price based on
                    the effective dates specified in #7</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e991 ">
                  <p style="margin-bottom:0;"><code>Asset.AnnualPremium__c</code>&nbsp;=&nbsp;Price/ContractTerm*12</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e991 ">
                  <p style="margin-bottom:0;"><code>Asset.MonthlyPremium__c</code>&nbsp;=&nbsp;Price/ContractTerm</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Associates dependents to the policies as Held Product Relationships (`AssetPartyRelationship__c`). While creating asset party relationship for dependents, the partyId must be provided in the dependents node.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Another Insurance Policy Participant (`InsurancePolicyParticipant`) is created for the primary member, but no record is created for the primary member in Held Product Relationship (AssetPartyRelationship\_\_c).
10. Creates Policy Coverages (`AssetCoverage__c`) for the coverage items.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e1094">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e1100">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1094 ">
              <p style="margin-bottom:0;">
                <code>inputKey </code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1100 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The key to a pre-transformed JSON structure
                that contains information the service needs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1094 ">
              <p style="margin-bottom:0;">
                <code>memberPlanIntegrationProcedure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1100 ">
              <p style="margin-bottom:0;">Initiates a custom integration procedure based on the user
                configuration. When you use this option, it passes all options of the
                service to the custom integration procedure and all policy Ids as input to
                integrate with the object, for example the insurance policy object with
                the member plan.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The service takes the input JSON specified by the `inputKey`. In this example, `inputKey` = `enrollmentJson`.

The service requires:

- `contractId`: <value\>
- `Dependents`: <list of maps for contactId and relationshipType of the dependents>.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    While using enrollPlans service to generate Asset and AssetPartyRelationship, if dependents are passed in enrollmentJson, then corresponding partyId must be provided.
- [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.") including attributes and child products

This input JSON can have either a list of objects or a map, because the service supports creating either one policy or multiple policies.

To support Person Account Id, `primaryMemberId` is a new node added to the `enrollmentJson`. It supports both Person Account Id and ContactId for backward compatibility. Based on the Id type of `primaryMemberId`, the services work as described in service description.

Similarly, for dependents, `memberId` node is added. It supports both Person Account Id and contact Id for backward compatibility. Based on the Id type of `memberId`, the services work as described in service description.

In this example, the JSON includes three policies.

`{    "enrollmentJson":[       {          "primaryMemberContactId":"0035w00003HjCFcAAN",                   "primaryMemberId" : "0015e00000DvQ89AAF"          "contractId":"8005w000001mT4MAAU",          "dependents":{             "IsSpouse":false,             "contactId":"0035w00003HhfXPAAZ",             "memberId": "0015e00000RvO24IAJ"             "LastName":"Jones",             "FirstName":"Jean",             "relationshipType":"Child"          },          "Id":"01t5w00000EZUtMAAX",          "Name":"HMO 500",          "Family":"Other",          "ProductCode":"SG-HMO-500",          "Type__c":"Medical",          "SubType__c":"HMO",          "RecordTypeName__c":"Product",          "IsConfigurable__c":false,          "PricingFormula__c":"GroupPremium",          "productId":"01t5w00000EZUtMAAX",          "currencyCode":"USD",          "currencySymbol":"$",          "Price":300,          "planId":"a2S5w0000034B2cEAE",          "planRateType":"Age",          "attributeCategories":{             "totalSize":1,             "records":[                {                   "Code__c":"SG_Medical",                   "Name":"SG Medical",                   "id":"a085w00000uA9v6AAC",                   "productAttributes":{                      "totalSize":1,                      "records":[                         {                            "rulesCode":"SG-HMO-500.SG_annualDed_INN",                            "productCode":"SG-HMO-500",                            "code":"SG_annualDed_INN",                            "dataType":"text",                            "inputType":"text",                            "multiselect":false,                            "required":false,                            "readonly":true,                            "disabled":true,                            "filterable":true,                            "attributeId":"a095w000010zIYkAAM",                            "label":"Deductible",                            "hasRules":false,                            "hidden":false,                            "cloneable":true,                            "isNotTranslatable":false,                            "values":[                               {                                  "readonly":true,                                  "disabled":true                               }                            ],                            "userValues":"$500 / $1,000",                            "attributeGroupType":"In-Network"                         }                      ]                   }                }             ]          },          "childProducts":{             "totalSize":1,             "records":[                {                   "Id":"01t5w00000EZUA7AAP",                   "Name":"Emergency Services",                   "ProductCode":"SG_Emerg_Serv",                   "Type__c":"Medical",                   "IsRecommended__c":false,                   "RecordTypeName__c":"CoverageSpec",                   "IsConfigurable__c":true,                   "productId":"01t5w00000EZUA7AAP",                   "pciId":"a3A5w000000Ib6fEAC",                   "isOptional":false,                   "isSelected":true,                   "attributeCategories":{                      "totalSize":1,                      "records":[                         {                            "Code__c":"SG_Medical",                            "Name":"SG Medical",                            "id":"a085w00000uA9v6AAC",                            "productAttributes":{                               "totalSize":1,                               "records":[                                  {                                     "code":"SG_urgentCareFacility_OON",                                     "dataType":"text",                                     "inputType":"dropdown",                                     "multiselect":false,                                     "required":false,                                     "readonly":false,                                     "disabled":false,                                     "filterable":true,                                     "attributeId":"a095w000010zIZRAA2",                                     "label":"Urgent Care Facility",                                     "hasRules":false,                                     "hidden":false,                                     "cloneable":true,                                     "isNotTranslatable":false,                                     "values":[                                        {                                           "id":"0",                                           "label":"Not Covered",                                           "readonly":false,                                           "disabled":false,                                           "value":"Not Covered"                                        },                                        {                                           "id":"1",                                           "label":"40% Coins After Ded",                                           "readonly":false,                                           "disabled":false,                                           "value":"40% Coins After Ded"                                        },                                        {                                           "id":"2",                                           "label":"50% Coins After Ded",                                           "readonly":false,                                           "disabled":false,                                           "value":"50% Coins After Ded"                                        },                                        {                                           "id":"3",                                           "label":"30% Coins After Ded",                                           "readonly":false,                                           "disabled":false,                                           "value":"30% Coins After Ded"                                        }                                     ],                                     "userValues":"Not Covered",                                     "attributeGroupType":"Out-Of-Network"                                  }                               ]                            }                         }                      ]                   }                }             ]          }       }    ] }`

## Output JSON

The list of policies created by the service.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Policies Created by the Service">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e1269">
              <p style="margin-bottom:0;">assetIds</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d368558e1275">
              <p>InsurancePolicy&nbsp;record IDs for Insurance
                Policy records.</p>
              <p style="margin-bottom:0;">Asset&nbsp;record IDs for Assets records.</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="assetIds" class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1269 ">
              <p style="margin-bottom:0;">policyIds</p>
            </td>

            <td data-label="InsurancePolicy&nbsp;record IDs for Insurance Policy records. Asset&nbsp;record IDs for Assets records." class="slds-cell-wrap" style="vertical-align:top;" headers="d368558e1275 ">
              <p style="margin-bottom:0;">InsurancePolicy&nbsp;record IDs. Generated only for Insurance Policy records.</p>
            </td>

          </tr>
        </tbody>
      </table>

`{    "assetIds":[       {          "assetId":"0036F00002Q4wlSQAR"       },       {          "assetId":"0036F00002Q4wlSQAQ"       }    ],    "policyIds":[       "0036F00002Q4wlSQAR",       "0036F00002Q4wlSQAQ"    ] }`