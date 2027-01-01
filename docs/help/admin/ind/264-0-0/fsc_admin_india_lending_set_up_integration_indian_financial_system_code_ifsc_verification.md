---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29898001a090053369c19bb574d52345c29c5d1a534ed9612c90f9cd749b7c55
title: Set Up an Integration for Indian Financial System Code (IFSC) Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_indian_financial_system_code_ifsc_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_indian_financial_system_code_ifsc_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82edb94a17e2b4e70668f0a318d441adfcc0177de42579ac06d32ab8bfb6f102
description: Set up an integration to verify the IFSC code provided by your loan applicants so that loan disbursement, EMI collection, and other financial transactions are routed to the correct branch of the bank.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Indian Financial System Code (IFSC) Verification

Set up an integration to verify the IFSC code provided by your loan applicants so that loan disbursement, EMI collection, and other financial transactions are routed to the correct branch of the bank.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113230e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113230e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. To generate the session token for the Video PD process, create an integration definition.
    
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaIFSCCodeCheck as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to run the IFSC verification.
    6. Select **DigitalLendingIndiaIntegInputIFSCCodeCheck** as the input processor.
    7. Turn on Integration Ochestrator.
    8. Select the **IntegrationOrchestrationShowIntegTimelineDetails** Flexcard.
        
        Make sure to select a cloned and activated version of the Flexcard. This Flexcard shows the integration execution status and the request and response details.
    9. Select **Automatic** as the integration execution mode.
    
    This integration definition is automatically invoked when the application form record transitions from the Operations stage to the Book to Core stage, provided a stage transition plan is configured for the application form record stages in Stage Management. See [Create a Stage Management Configuration for Application Form Record Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.").
    
    The DigitalLendingIndiaIntegInputIFSCCodeCheck input processor calls the DigitalLendingIndiaIFSCCodeRequest Data Mapper.
    
    To prepare the input in a format as expected by the external service API for verifying the IFSC details, configure the cloned copy of the DigitalLendingIndiaIFSCCodeRequest Data Mapper.
3. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")