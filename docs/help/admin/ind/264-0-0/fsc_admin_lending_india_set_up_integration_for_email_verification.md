---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e87248106fb8bf92b311ae990b56e2e8a3f5c9ebd34bf8fbfc791622487b957
title: Set Up an Integration for Email Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_lending_india_set_up_integration_for_email_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lending_india_set_up_integration_for_email_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7be61189370d508f5dae6ab4422e72a074eb0a29ec384786767aa33c6e3f4d9
description: Set up an integration definition to verify the authenticity of the applicant’s email address.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Email Verification

Set up an integration definition to verify the authenticity of the applicant’s email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37066e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37066e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37066e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37066e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37066e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select**Integration Definitions**.
2. To validate the PAN uploaded by the applicant, create an integration definition.
    
    1. Click**\+ New**.
    2. Select**External Services Defined**as the type.
    3. EnterDigitalLendingIndiaEmailAdvancedAuthIntegDefas the integration definition name.
    4. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For the action, select the method or the operation of the service provider API to be called to match the address of the party profile with the address in Aadhaar.
    6. Select**DigitalLendingIndiaEmailAuthAdvancedInput** as the input processor.
    7. Select **DigitalLendingIndiaEmailAuthAdvancedOutput** as the output processor.
    8. Turn on Integration Ochestrator.
    9. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    10. Select**Manual**as the integration execution mode.
    
    The DigitalLendingIndia\_ExecuteEmailAdvancedAuth integration procedure invokes this integration definition from the DigitalLendingIndiaApplicationFormOnboarding and DigitalLendingIndiaAdditionalApplicantOnboarding Omniscript. It is triggered when the user clicks on the Verify Email button after entering the email on the Omniscript.
    
    The DigitalLendingIndiaEmailAuthAdvancedInput input processor calls these data mappers.
    
    - DigitalLendingIndiaEmailAdvancedAuth
    - DigitalLendingIndiaCreatePartyIdentityVerf
    - DigitalLendingIndiaGenPANAdvncdAuthRqstBody
    
    The DigitalLendingIndiaEmailAuthAdvancedOutput output processor calls these data mappers.
    
    - DigitalLendingIndiaGetPartyProfileAccount
    - DigitalLendingIndiaUpdateVIdEntities
3. Save your changes and activate the integration definition.