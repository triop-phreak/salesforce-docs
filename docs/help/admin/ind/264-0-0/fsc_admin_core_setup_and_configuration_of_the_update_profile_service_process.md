---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09cb6260728c873d6e6e68c378e943c51a0abd7ccd73909efed8c14143c02e8d
title: Setup and Configuration of the Update Profile Service Process for Wealth Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_update_profile_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_update_profile_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d19809aa1b3ba1cd2a6c12bf4ee00bb5994fd3fa3a1b752970e8fd2bb5ed6c38
description: Give your reps an easy-to-follow process for capturing the customer requests to update profile information by enabling the Update Profile service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Update Profile Service Process for Wealth Banking

Give your reps an easy-to-follow process for capturing the customer requests to update profile information by enabling the Update Profile service process through Service Process Studio.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353900e61">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353900e63">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353900e65">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e61 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">/InvestmentAccounts/Update</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e65 ">Triggers the fulfillment flow to process the request in MuleSoft (or
              other middleware).</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">/customers/{customerId}</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e61 ">Integration Definitions</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">FSCWlth_UpdateProfileCustomer</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e65 ">Calls the API to submit a client’s request in the core banking
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">FSCWlth_UpdateProfileFinancialAccount</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e61 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">fscserviceprocess.FSCWlthUpdateProfileCustomerIntegPrvd</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d353900e65 ">Implements the business logic required for the service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">fscserviceprocess.FSCWlthUpdateProfileFinAccIntegPrvd</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e61 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">FSCWlth/UpdateProfile</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e65 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e61 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">Process Update Profile</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e65 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e61 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">FSC Wealth Update Profile</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e65 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e61 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e63 ">/FSCWlth/UpdateProfile/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d353900e65 ">Adds Omniscript to the
              Action Launcher
              component.</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    To use the Update Profile service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    The Update Profile Service Process uses the FSCWlth\_UpdateProfileCustomer and FSCWlth\_UpdateProfileFinancialAccount integration definitions. It calls the API to submit the client’s Update Profile request to the core banking system. You can use these integration definitions, or create your own.
- **[Clone and Activate the Omniscript for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Update Profile service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone and Activate the Update Profile Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_update_profile_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit an Update Profile request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Update Profile Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_update_profile_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the logo with the Update Profile service process for customer interactions.
- **[Create an Update Profile Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_update_profile_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Update Profile service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Update Profile service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create Document Types for the Wealth Banking Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_document_types_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Set up document types to help your users select a supporting documentation type that confirms the client’s profile details.
- **[Create a Decision Matrix for the Wealth Banking Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_decision_matrix_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Create a decision matrix and add the Update Profile service process and document types. To show a list of valid document types that a user can select, the Update Profile service process uses Business Rules Engine to create rules by using decision matrices and expression sets. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
- **[Create an Expression Set for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_expression_set_for_the_update_profile_service_process.htm&release=264.0.0&type=5)**  
    Create an expression set to read the values in the decision matrix and populate the values in the document type.
- **[Create an Update Profile Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_update_profile_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Update Profile Omniscript, create an Action Launcher deployment that uses the service process template. If you already have an action launcher deployment, add the Update Profile Omniscript to it.
- **[Add the Update Profile Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_update_profile_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Update Profile Omniscript, add the Update Profile action launcher component to the account page layout.
- **[Configure State and Country or Territory Picklists for the Update Profile Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_update_profile_card.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.