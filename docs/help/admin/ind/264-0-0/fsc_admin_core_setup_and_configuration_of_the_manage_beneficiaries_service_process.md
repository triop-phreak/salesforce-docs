---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302a077e0f366b52b32f4e5f6c7b28cc8d341a008d8db70c32c8135bd88d4296
title: Setup and Configuration of the Manage Beneficiaries Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_manage_beneficiaries_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1dffb790d721605fae6c157e90840caaa6ce0eeec1f20095fa96569e701a040
description: Give your service reps an easy-to-follow process to help manage beneficiaries by enabling the Manage Beneficiaries service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Manage Beneficiaries Service Process for Retail Banking

Give your service reps an easy-to-follow process to help manage beneficiaries by enabling the Manage Beneficiaries service process through Service Process Studio.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113891e53">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113891e55">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113891e57">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d113891e53 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">/SavingsAccount/{accountId}/Initiate</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d113891e57 ">Triggers the fulfillment flow to process the request in MuleSoft (or
              other middleware).</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">/SavingsAccount/{accountId}/Delete</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">/CurrentAccount/{accountId}/Initiate</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">/CurrentAccount/{accountId}/Delete</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Integration Definitions</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">FSC_ManageBeneficiaries</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Calls the API to submit a client’s request in the card management system.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">fscserviceprocess.ManageBeneficiariesIntegrationProvider</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Implements the business logic required for the service process integration.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">FSC/ManageBeneficiaries</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">Process Manage Beneficiaries</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">Manage Beneficiaries</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e53 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e55 ">/FSC/ManageBeneficiaries/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d113891e57 ">Adds Omniscript to the Action Launcher component.&nbsp;</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Manage Beneficiaries Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5)**  
    To use the Manage Beneficiaries service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Manage Beneficiaries Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Manage Beneficiaries Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5)**  
    The Manage Beneficiaries Service Process uses the FSC\_ManageBeneficiaries integration definition. It calls the API to submit the client’s Manage Beneficiaries request to the core banking system. Use this integration definition, or create your own.
- **[Clone the Omniscript for the Manage Beneficiaries Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Manage Beneficiaries service process. Use the Manage Beneficiaries Omniscript as is, or customize it to meet your business needs.
- **[Clone the Manage Beneficiaries Salesforce Flow for Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_beneficiaries_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Manage Beneficiaries request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Manage Beneficiaries Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_beneficiaries_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Manage Beneficiaries service process for customer interactions.
- **[Create a Manage Beneficiaries Retail Banking Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_beneficiaries_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Manage Beneficiaries service process and enter the details to make sure that users have a tailored and efficient way to manage their beneficiaries.
- **[Add Data Attributes for the Manage Beneficiaries Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Manage Beneficiaries service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Manage Beneficiaries Action for Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_beneficiaries_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Manage Beneficiaries Omniscript, create an Action Launcher deployment that uses the service process template. If you already have an Action Launcher deployment, add the Manage Beneficiaries Omniscript to it.
- **[Add the Manage Beneficiaries Action to the Account Page for Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_beneficiaries_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    Add the Manage Beneficiaries action launcher component to the account page layout to give your users quick access to the Manage Beneficiaries Omniscript.
- **[Configure State and Country or Territory Picklists for Manage Beneficiaries Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_manage_beneficiaries_card.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.