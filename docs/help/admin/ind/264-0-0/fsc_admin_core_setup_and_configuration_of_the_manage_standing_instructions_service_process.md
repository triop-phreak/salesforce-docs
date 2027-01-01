---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a24cf3598af2a6f441294a9e963f7f092cdfbb65e01706837f34740802da8a0
title: Setup and Configuration of the Manage Standing Instructions Service Process for Wealth Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_manage_standing_instructions_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7466dc32c37e10e13621c66763dcd838725aaad2d794cd21c8c546dbc73986af
description: Use the Service Process Studio to enable the Manage Standing Instructions service process to give your service reps an easy-to-follow process for capturing the customer requests to add or delete standing instructions.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Manage Standing Instructions Service Process for Wealth Banking

Use the Service Process Studio to enable the Manage Standing Instructions service process to give your service reps an easy-to-follow process for capturing the customer requests to add or delete standing instructions.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d320140e61">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d320140e63">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d320140e65">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e61 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">
              <p>/InvestmentAccounts/{accountId}/Payments/Retrieve</p>
              <p>/InvestmentAccounts/{accountId}/Payments/Initiate</p>
              <p style="margin-bottom:0;">/InvestmentAccounts/{accountId}/Payments/Update</p>
            </td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e65 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
              middleware).</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d320140e61 ">Integration Definitions</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">FSCWlth_ManageStandingInstructions</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d320140e65 ">Calls the API to submit a client’s request in the card banking
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">FSCWlth_GetStandingInstructionDetails</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d320140e61 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">fscserviceprocess.FSCWlthManageStndInstrIntegProvide</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d320140e65 ">Implements the business logic required for the service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">fscserviceprocess.FSCWlthManageStndInstrSvcIntegProvider</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e61 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">FSCWlth/ManageStandingInstructionsML</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e65 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e61 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">Process Wealth Manage Standing Instructions</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e65 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e61 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">Manage Standing Instructions for Wealth</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e65 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e61 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e63 ">/FSCWlth/ManageStandingInstructionsML/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d320140e65 ">Adds an Omniscript to the Action Launcher component.&nbsp;</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Manage Standing Instructions Service Process for Wealth Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_manage_wealth_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    To use the Manage Standing Instructions service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_manage_wealth_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Manage Standing Instructions Service ProcessI](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_standing_instructions_service_processi.htm&release=264.0.0&type=5)**  
    ​​The Manage Standing Instructions service process uses the `FSCWlth_ManageStandingInstructions` and `FSCWlth_GetStandingInstructionDetails` integration definitions. It calls the API to submit the client’s Manage Standing Instructions request to the core banking system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_omniscript_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Manage Standing Instructions service process. Use the Omniscript as it is, or customize it to meet your business needs.
- **[Clone the Manage Standing Instructions Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_manage_standing_instructions_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Manage Standing Instructions Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_wealth_standing_instructions_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the logo with the Manage Standing Instructions service process for customer interactions.
- **[Create a Manage Standing Instructions Service Process for Wealth Banking from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_wealth_standing_instructions_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Manage Standing Instructions service process and enter the details.
- **[Add Data Attributes for the Manage Standing Instructions Wealth Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_wealth_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Manage Standing Instructions service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Manage Standing Instructions Action for Wealth Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_wealth_manage_standing_instructions_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Manage Standing Instructions Omniscript.  If you have an existing Action Launcher deployment, add the Manage Standing Instructions Omniscript to it.
- **[​​Add the Manage Standing Instructions Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_standing_instructions_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    Add the Manage Standing Instructions Action Launcher component to the account page layout to give your users quick access to the Manage Standing Instructions Omniscript.
- **[Configure State and Country/Territory Picklists Manage Standing Instructions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_manage_standing_instructions.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.