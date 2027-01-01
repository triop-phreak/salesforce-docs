---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5c96435391eae334d9dd01e77827e9283e3c3f18edb3694d9b7417b93b5f9f4
title: Set Up an Integration for Bank Account Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_bank_account_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_bank_account_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0558241a0a3b9901f7f69ba07c6e51a66fbf29f75d7e28c8cb4619390a0588c
description: Set up an integration to verify the bank account details provided by your loan applicants.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Bank Account Verification

Set up an integration to verify the bank account details provided by your loan applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d368636e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368636e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368636e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368636e72 ">To create or update an Integration Procedure, Data Mapper, or an Omniscript</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368636e72 ">
              <p>OmniStudio Admin permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Fund box, enter integration definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    
    1. Select the type as **External Services Defined**.
    2. Enter the integration definition name as DigitalLendingIndiaBankAccVerification.
    3. For the external service, enter the name of the registered external service that you want to use to connect to an external API.
    4. For the action, select the method or the operation of the service provider API to be called to verify the bank account details.
    5. Select the input processor as **DigitalLendingIndiaBankAccRequest**.
    6. Select the output processor as **DigitalLendingIndiaBankAccResponse**.
    7. Turn on **Integration Ochestrator**.
    8. Select **IntegrationOrchestrationShowIntegTimelineDetails** as the FlexCard.
        
        Make sure that you’ve selected a cloned and activated version of the FlexCard. This FlexCard shows the integration execution status and the request and response details.
    9. Select **Automatic** as the integration execution mode.
    
    This integration definition is automatically triggered when the application form record transitions from the Operations stage to the Book to Core stage, provided that a stage transition plan is configured for the application form record stages in Stage Management. See [Create a Stage Management Configuration for Application Form Record Stages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5 "Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.").
    
    The DigitalLendingIndiaBankAccRequest input processor calls the DigitalLendingIndiaGetPymtMandate Data Mapper. 
    
    To prepare the input in a format as expected by the external service API for verifying the bank account details, configure the DigitalLendingIndiaGetPymtMandate Data Mapper.
    
    The DigitalLendingIndiaBankAccResponse output processor calls the DigitalLendingIndiaUpdatePaymentMandate Data Mapper. 
    
    To handle the response from the external service API for bank account verification, configure the cloned copy of the DigitalLendingIndiaUpdatePaymentMandate Data Mapper.
4. Save your changes and activate the integration definition.

#### See Also

- [Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")