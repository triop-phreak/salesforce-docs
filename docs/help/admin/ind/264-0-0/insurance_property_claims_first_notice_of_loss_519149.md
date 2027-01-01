---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3926e4b39ed430f4fe285a884d58658fd65b1e11c9081ebc47567e3f1734e905
title: Property Claims First Notice of Loss
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_property_claims_first_notice_of_loss_519149.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_property_claims_first_notice_of_loss_519149.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0f5c4725d06c09ba236371dc0d56cc02f7738257ed8ca5084f4c98b3ad9974c
description: Property damage happens. When it does, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes a property FNOL OmniScript that does just this.
products:
  - Insurance
release: "264"
---
# Property Claims First Notice of Loss

Property damage happens. When it does, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes a property FNOL OmniScript that does just this.

To show how to gather information about accidents, the property FNOL OmniScript does these things:

- Gathers initial loss information
- Creates a claim record
- Runs rules in the background
- Puts the claim into an adjuster's workflow

The Property FNOL OmniScript name is:

- Type/SubType: Insproperty/claimsFSC
- Version name: propertyClaimFNOLFsc

Here is the claims FNOL business process flow:

![The Claims FNOL flow with services.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/claimsfnolflowwithservices_800.png)

## How It Works

Now let's step through the OmniScript the same way as a user sees it.

This OmniScript begins for a policyholder, broker, or agent after the policy number has been entered into the system, which finds the policy and uses the data in it. The OmniScript is triggered when the user selects **File Claim** from the policy.

The FNOL OmniScript starts by asking what kind of damage incident happened along with basic information about the incident. The date of the incident is important. The system uses that date to help determine whether the policyholder is covered for the incident.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can also add images that show a user visually what different incidents look like.

Behind the scenes, the OmniScript calls a service that creates the initial claim record.

The OmniScript then asks for details of the damage for the incidents that were selected at the beginning.

The OmniScript asks whether any other property was damaged in this incident. In this case, we select no. If a user selects yes, the user gets more space to enter information about the other property's damage.

Next we tell whether anyone was injured in the incident. In this case, we select no. If a user selects yes, they get more space to enter information about injuries.

We mention if the police were notified and if there's a police report that can be uploaded if we have a copy.

After we finish entering information, the system provides a claim confirmation that includes the claim number.

## What's in It

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137340e157">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137340e163">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137340e169">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137340e175">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">setProductCodes</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Sets the product codes of the selected policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">setPolicyId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Sets the policy ID of the selected policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">getPolicyNumber</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Retrieves the policy details.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">insClaims_ReadPolicyProperty_FSCClaimFNOLOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">enterDetailsofAccident</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen for the user to enter incident information.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">lookupClaimElements</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Matrix Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Finds the elements of the type of claim the user chose.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">createClaimFSC</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Creates the initial claim record.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">createPropertyClaimProcessFSC</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">propertyDamages</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen for the user to enter property damage information.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">getInsuredItems</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Finds and returns insured items and insured parties from a policy</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&amp;release=264.0.0&amp;type=5" title="Use this service to find and return insured items and insured parties from a policy (asset).">InsPolicyService:getInsuredItems</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">transformForScheduledItems</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Transforms the insured item data.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">Trans_getSelectedItemsData_claimsOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">propertyDamangedetailsStep</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen to enter property damage information.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">createDamagedProperty</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Transforms the property damage information and then calls InsClaimService:createUpdateClaim to update the information in the claim record.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">AddFirstPartyPropertyToClaim</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">createScheduledItems</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Transforms the scheduled item information and then calls InsClaimService:createUpdateClaim to update the information in the claim record.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">AddScheduledItemToClaim</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">otherPropertyDamages</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen to enter information about other property damages.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">InjuryLineItems</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen to enter information about other injuries.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">evidence</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays the screen to enter information about a police report, if any.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">setClaimName</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Sets values of the claim name.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">updateClaimName</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Updates the initial claim record with all the information.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">Ins_UpdateClaimName</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">evaluateClaimProductRules</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Calls <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimcoverageservice__invokeproductrules.htm&amp;release=264.0.0&amp;type=5" title="Use this service when creating claim coverages to invoke product rules for state transitions.">InsClaimCoverageService:invokeProductRules</a> to evaluate rules for property FNOL claims.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">propClaimRuleEvaluateService</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">setAdjustorRules</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Setting the claim rules from the previous step.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">getClaimNumber</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Extracts the Claim ID for the policy.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">insClaim_ReadFSCClaimByClaimId_FNOLOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e157 ">
              <p style="margin-bottom:0;">claim</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e163 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e169 ">
              <p style="margin-bottom:0;">Displays a confirmation for the claim that is created.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d137340e175 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>