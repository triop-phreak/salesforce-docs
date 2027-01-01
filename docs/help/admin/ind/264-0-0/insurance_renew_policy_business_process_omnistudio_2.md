---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aced3a51c32339fbbd6db251d02fb4c7d30ca56ebf1dd70183355c4e413c264
title: Renew Policy Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_renew_policy_business_process_omnistudio_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_renew_policy_business_process_omnistudio_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d22d357d01711ac30b5203a068621b4d0c797fedf6952195df5cf14485a813f
description: When it's time to renew your policy, you get an email with a renewal link. Then all you have to do is enter some details for the renewal and it's all done. It's that simple! Carry on reading to find out details of this process.
products:
  - Insurance
release: "264"
---
# Renew Policy Business Process

When it's time to renew your policy, you get an email with a renewal link. Then all you have to do is enter some details for the renewal and it's all done. It's that simple! Carry on reading to find out details of this process.

## Renew Policy OmniScript

The renew policy OmniScript is available in OmniScripts under Type - insFSC/RenewPolicy and Version Name - Renew Policy FSC. You can launch the OmniScript from multiple locations.

You can launch this OmniScript from:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e45">
              <p style="margin-bottom:0;">If you're a</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e51">
              <p style="margin-bottom:0;">Launch OmniScript from </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If you're a" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e45 ">
              <p style="margin-bottom:0;">Broker or Agent</p>
            </td>

            <td data-label="Launch OmniScript from" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e51 ">
              <p style="margin-bottom:0;">Broker Portal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If you're a" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e45 ">
              <p style="margin-bottom:0;">Customer who owns insurance policies</p>
            </td>

            <td data-label="Launch OmniScript from" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e51 ">
              <p style="margin-bottom:0;">Customer Portal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If you're a" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e45 ">
              <p>Internal insurance agent </p>
              <p style="margin-bottom:0;">Vlocity admin</p>
            </td>

            <td data-label="Launch OmniScript from" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e51 ">
              <p style="margin-bottom:0;">Vlocity Admin Lightning Experience</p>
            </td>

          </tr>
        </tbody>
      </table>

## How Renew Policy Works

The Renew Policy workflow renews your policy.

1. The OmniScript takes a policy Id and uses the [InsPolicyService:getInsuredItems](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&release=264.0.0&type=5 "Use this service to find and return insured items and insured parties from a policy (asset).") and [InsPolicyService:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&release=264.0.0&type=5 "Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.") and services to retrieve data about the vehicles insured by this policy and the corresponding coverages for them.
2. It calls an Omnistudio Data Mapper to transform the data from the service to get it ready to display.
3. It then displays the vehicle and coverage details and lets the user modify coverages. If users modify coverages, the policy is repriced accordingly and the price is updated on the user interface.
    
    ![The Let's Modify Your Coverage screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b3dded59-8eb8-1eda-f5c9-fc9773242d2c-en.png)
4. The OmniScript uses this information to create a renewed policy.
5. Next, a Data Mapper updates the old policy to show that it has been renewed.
6. The OmniScript then uses a FlexCard to show information about the renewed policy.
    
    ![The Policy Renewed screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-f8710c97-30f4-585b-4b81-054fdc69c274-en.png)

## What's in the Renew Policy OmniScript

The Renew Policy OmniScript has components to get insured items and policy coverages, to set renewal dates and policy ID, to configure coverages, and to update policies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e216">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e222">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e228">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199983e234">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">SetPolicyId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Retrieves the effective date and policy ID of the policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">GetInsuredItems</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Calls the service to get a list of the insured items.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to find and return insured items and insured parties from a policy (asset).">InsPolicyService:getInsuredItems</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">GetPolicyCoverages</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Calls the service to get a list of the applicable coverages.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.">InsPolicyService:getPolicyDetails</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">setDisplayValues</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Transforms the policy data for display.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">Fsc_ReadPolicyDetails</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">SetRenewDate</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Retrieves the policy renewal date.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">configure</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Lets users configure coverages for the renewed policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">createUpdatePolicy</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Calls an integration procedure that creates the renewed policy using the InsPolicyService: createPolicyVersion service. </p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">CreateRenewedPolicyVersion</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">UpdateOldPolicy</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Updates the old policy record renewal information.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">Ins_PostOldPolicyVersion_FscOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e216 ">
              <p style="margin-bottom:0;">confirmationScreen1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e222 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e228 ">
              <p style="margin-bottom:0;">Displays the details of the renewed policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d199983e234 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

## How to Renew a Policy

Customer services reps, policyholders and brokers can renew policies three different ways.

- [Renew a Policy from the Policy UI](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_from_the_policy_with_omnistudio.htm&release=264.0.0&type=5 "A customer service rep or internal insurance agent with access to the Policy UI can renew policies from that UI.")
- [Renew Policies from the Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_from_the_digital_experience_site_with_omnistudio.htm&release=264.0.0&type=5 "Policyholders and brokers can renew policies right from their Experience Sites.")
- [Renew a Policy Through Email](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_through_email_with_omnistudio.htm&release=264.0.0&type=5 "A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like:")

- **[Insurance Application Suite Renew a Policy from the Policy UI](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_from_the_policy_with_omnistudio.htm&release=264.0.0&type=5)**  
    A customer service rep or internal insurance agent with access to the Policy UI can renew policies from that UI.
- **[Insurance Application Suite Renew a Policy from the Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_from_the_digital_experience_site_with_omnistudio.htm&release=264.0.0&type=5)**  
    Policyholders and brokers can renew policies right from their Experience Sites.
- **[Insurance Application Suite Renew a Policy Through Email](https://help.salesforce.com/s/articleView?id=ind.insurance_application_suite_renew_a_policy_through_email_with_omnistudio.htm&release=264.0.0&type=5)**  
    A week before your policy expires, you receive a reminder email to renew your policy. Here's what an example email looks like: