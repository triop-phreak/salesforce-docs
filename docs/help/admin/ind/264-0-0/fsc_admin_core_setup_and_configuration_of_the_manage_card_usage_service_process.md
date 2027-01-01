---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3c1174f9387bbff091b905a7bd635369da16980d47b3abb19ceed0b08dd4840
title: Setup and Configuration of the Manage Card Usage Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_manage_card_usage_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_card_usage_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40e75acd551ed78cf4fa40b447b6b8ced1ff1956e2902bbbf2036795e258b79c
description: Give your service reps an easy-to-follow process to help customers set and adjust their card usage limits, by enabling the Manage Card Usage service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Manage Card Usage Service Process

Give your service reps an easy-to-follow process to help customers set and adjust their card usage limits, by enabling the Manage Card Usage service process through Service Process Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100033e75">TYPE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100033e78">NAME</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100033e81">WHAT IT DOES</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e75 ">API Endpoints</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 "><a name="fsc_admin_core_setup_and_configuration_of_the_manage_card_usage_service_process__ul_z4z_mff_22c"><!-- --></a>
            <ul id="fsc_admin_core_setup_and_configuration_of_the_manage_card_usage_service_process__ul_z4z_mff_22c">
              <li>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Retrieve </li>

              <li>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Update </li>

              <li>/CreditCard/{creditCardId}/Retrieve </li>

              <li>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Retrieve </li>

              <li>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Update </li>

              <li>/CurrentAccount/{currentaccountId}/Retrieve </li>

              <li>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Retrieve </li>

              <li>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Update </li>

              <li>/SavingsAccount/{savingsaccountId}/Retrieve</li>

            </ul>
          </td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e81 ">Calls the outbound API endpoints in MuleSoft (or other middleware) that the
            fulfillment flow uses to fulfill the request.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d100033e75 ">Integration Definitions</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">FSCRtl_ManageCardUsage</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d100033e81 ">Calls the API to submit a client’s request in the card management
            system.</td>

        </tr>
        <tr class="">
          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">FSCRtl_FetchCardLimits</td>

        </tr>
        <tr class="">
          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">FSCRtl_FetchCardControls</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d100033e75 ">Apex</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">fscserviceprocess.FSCRtlMngCardUseIntegPrvd</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d100033e81 ">Implements the business logic required for the service process
            integration.</td>

        </tr>
        <tr class="">
          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">fscserviceprocess.FSCRtlFetchCardLimits</td>

        </tr>
        <tr class="">
          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">fscserviceprocess.FSCRtlFetchCardControls</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e75 ">Omniscript</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">FSCRtl/ManageCardUsage</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e81 ">Gives a guided path for completing the request intake process.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e75 ">Flow Orchestrator Work Guide</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">Process Manage Card Usage</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e81 ">Activates record-triggered flow orchestrator whenever a request is made, attempts
            to process it, and acts based on the outcome.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e75 ">Service Process Template</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">Manage Card Usage</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e81 ">Creates a unique version of the service process from a predefined
            template.</td>

        </tr>
        <tr class="">
          <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e75 ">Action Launcher Deployment</td>

          <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e78 ">/FSCRtl/ManageCardUsage/Multi-Language</td>

          <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d100033e81 ">Adds Omniscript to the action launcher component.</td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions for the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5)**  
    To use the Manage Card Usage service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5)**  
    The Manage Card Usage Service Process uses the FSCRtl\_ManageCardUsage, FSCRtl\_FetchCardLimits, and FSCRtl\_FetchCardControls integration definitions. The service process calls the API to submit the client’s Manage Card Usage request to the card management system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Manage Card Usage service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Manage Card Usage Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_card_usage_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Manage Card Usage request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Manage Card Usage Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_card_usage_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Manage Card Usage service process for customer interactions.
- **[Create a Manage Card Usage Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_card_usage_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Manage Card Usage service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Manage Card Usage service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Manage Card Usage Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_card_usage_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Card Usage Omniscript.  If you have an existing action launcher deployment, add the Manage Card Usage Omniscript to it.
- **[Add the Manage Card Usage Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_card_usage_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Manage Card Usage Omniscript, add the Manage Card Usage Action Launcher component to the account page layout.
- **[Add the Manage Card Usage Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_card_usage_action_to_the_card_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Manage Card Usage Omniscript to ensure they can easily and efficiently manage their card usage.
- **[Configure State and Country or Territory Picklists for Manage Card Usage Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_manage_card_usage.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.