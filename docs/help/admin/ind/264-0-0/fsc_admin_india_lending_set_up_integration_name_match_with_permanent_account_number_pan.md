---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afae8e51386817b17770dfd112944cf53f0c73faf7c95687287c9950fbca3502
title: Set Up an Integration for Name Match with Permanent Account Number (PAN)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_name_match_with_permanent_account_number_pan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_name_match_with_permanent_account_number_pan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de54664836a8c2d98b611e5850a4b0fbc8abe63a3bb433992fc635dc5cfc03a7
description: Set up an integration to match the name provided by your loan applicants with their name on the PAN card.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Name Match with Permanent Account Number (PAN)

Set up an integration to match the name provided by your loan applicants with their name on the PAN card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202777e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202777e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202777e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202777e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202777e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaNameMatchIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the name of the party profile with PAN.
    6. Select **DigitalLendingIndia\_InitiateNameMatchRequest** as the input processor.
    7. Select **DigitalLendingIndia\_InitiateNameMatchResponse** as the output processor.
    8. Select **Manual** as the integration execution mode.
    9. Turn on Integration Ochestrator.
    10. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    11. Select **Manual** as the integration execution mode.
    
    The DigitalLendingIndia\_InitiatePartyProfileNameMatchwithPAN integration procedure from the DigitalLendingIndiaExecuteNameMatchPANAuthentication Omniscript invokes this integration definition. It’s triggered when a user runs the Omniscript from the record stage overview tab during the identity verification stage of the party profile. See [Create a Stage Management Configuration for Party Profile Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.").
    
    The DigitalLendingIndia\_InitiateNameMatchRequest input processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetInitiatedPartyIdentity
    - DigitalLendingIndiaCreatePartyIdentityVerificationStep
    - DigitalLendingIndiaTransformNameMatchRequest
    
    To prepare the input in a format as expected by the external service API for party profile name match with PAN, configure the cloned copy of the DigitalLendingIndiaTransformNameMatchRequest Data Mapper.
    
    The DigitalLendingIndia\_InitiateNameMatchResponse output processor calls these Data Mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdatePartyIdentityVerificationForNameMatch
    - DigitalLendingIndiaTransformNameMatchResponse
    
    To handle the response from the external service API for party profile name match with PAN, configure the cloned copy of the DigitalLendingIndiaTransformNameMatchResponse Data Mapper.
3. Save your changes and activate the integration definition.