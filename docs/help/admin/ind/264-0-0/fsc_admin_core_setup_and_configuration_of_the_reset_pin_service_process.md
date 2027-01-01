---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d6edbe3e57121e46f8fedc73733314a185367fc36ba50de78abcdcf7ff9f65c
title: Setup and Configuration of the Reset PIN Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2db2498e5b159c49f52e84f2851ddb156887227deb80eb5c4ee998752a15c96c
description: With Service Process Studio, enable the reset PIN service process so that your service reps can help their customers securely reset their PINs through an easy-to-follow process.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Reset PIN Service Process

With Service Process Studio, enable the reset PIN service process so that your service reps can help their customers securely reset their PINs through an easy-to-follow process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364413e60">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364413e62">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364413e64">WHAT
              IT
              DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e60 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">
              <p>Endpoints to Update Cards:</p><a name="fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process__ul_y5b_hsn_c2c"><!-- --></a>
              <ul id="fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process__ul_y5b_hsn_c2c">
                <li>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Update</li>
                <li>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Update</li>
                <li>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Update</li>
              </ul>
              <p>Endpoints to Validate Cards:</p><a name="fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process__ul_e1d_msn_c2c"><!-- --></a>
              <ul id="fsc_admin_core_setup_and_configuration_of_the_reset_pin_service_process__ul_e1d_msn_c2c">
                <li>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Validate</li>
                <li>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Validate </li>
                <li>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Validate</li>
              </ul>
            </td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e64 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
              middleware).</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d364413e60 ">Integration Definition</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">FSCRtl_ResetPIN</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d364413e64 ">Calls the API to submit a client’s request in the card management
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">FSCRtl_ValidateCardDetails</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d364413e60 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">fscserviceprocess.ResetPinIntegrationProvider</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d364413e64 ">Implements the business logic required for the service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">fscserviceprocess.ResetPinSvcIntegPrvd</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e60 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">FSCRtl/ResetPin</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e64 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e60 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">Process Reset PIN</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e64 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e60 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">Reset PIN</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e64 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e60 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e62 ">/FSCRtl/ResetPin/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d364413e64 ">Adds Omniscript to the Action Launcher component.</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Reset PIN Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_reset_pin_service_process.htm&release=264.0.0&type=5)**  
    To use the Reset PIN service process, assign the relevant permissions to your users.
- **[Set Up MuleSoft Integration and Create a Named Credential for the Reset PIN Service](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_reset_pin_service_process.htm&release=264.0.0&type=5)**  
    Enable MuleSoft Integration to connect your external banking system to Salesforce and create a named credential for the Reset PIN service process. Securely retrieve real-time financial account information from your external card management system.
- **[Create Integration Definitions for the Reset PIN Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_reset_pin_service_process.htm&release=264.0.0&type=5)**  
    The Reset PIN service process uses the FSCRtl\_ResetPIN and FSCRtl\_ValidateCardDetails integration definitions. It calls the API to submit the client’s PIN reset request to the card management system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Reset PIN Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_reset_pin_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Reset PIN service process. Use the Reset PIN Omniscript as is, or customize it to meet your business needs.
- **[Clone the Reset PIN Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_reset_pin_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Reset PIN request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Reset PIN Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_reset_pin_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Reset PIN service process for customer interactions.
- **[Create a Reset PIN Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_reset_pin_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Reset PIN service process and enter the details to ensure users have a tailored and efficient way to reset PIN.
- **[Add Data Attributes for the Reset PIN Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_reset_pin_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Reset PIN service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Reset PIN Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_reset_pin_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Reset PIN Omniscript, create an Action Launcher deployment that uses the service process template.  If you have an existing action launcher deployment, add the Reset PIN Omniscript to it.
- **[Add the Reset PIN Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_reset_pin_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    Add the Reset PIN action launcher component to the account page layout to give your users quick access to the Reset PIN Omniscript.
- **[Add the Reset PIN Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_reset_pin_action_to_the_card_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Reset PIN Omniscript. Add the Reset PIN action launcher component to the card record page to make it easier and faster for users to reset their PINs when needed.