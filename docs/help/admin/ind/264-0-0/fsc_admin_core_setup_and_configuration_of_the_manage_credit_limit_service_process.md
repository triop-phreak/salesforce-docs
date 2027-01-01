---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5243c093c0dc0e92542cd576d9dc12c87b1950b5bed93b5a52b23a1ae53746a2
title: Setup and Configuration of the Manage Credit Limit Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_manage_credit_limit_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23006bf9f3fc1c0b7dd10ddd2f69b5d4ae99f59e1d0362cc5452a25992a70843
description: Give your service reps an easy-to-follow process to help customers adjust their credit limits, by enabling the Manage Credit Limit service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Manage Credit Limit Service Process

Give your service reps an easy-to-follow process to help customers adjust their credit limits, by enabling the Manage Credit Limit service process through Service Process Studio.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d369355e53">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d369355e55">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d369355e57">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d369355e53 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">/SavingsAccount/{accountId}/Initiate</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d369355e57 ">Triggers the fulfillment flow to process the request in MuleSoft (or
              other middleware).</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">/SavingsAccount/{accountId}/Delete</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">/CurrentAccount/{accountId}/Initiate</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">/CurrentAccount/{accountId}/Delete</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d369355e53 ">Integration Definitions</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">FSCRtl_ManageCreditLimit</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d369355e57 ">Calls the API to submit a client’s request in the card banking
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">FSCRtl_FetchCardLimits</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d369355e53 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">fscserviceprocess.FSCRtlMngCrLmtIntegProvider</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d369355e57 ">Implements the business logic required for the service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">fscserviceprocess.FSCRtlFetchCardLimits</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e53 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">FSCRtl/ManageCreditLimit</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e57 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e53 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">Process Manage Credit Limit</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e57 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e53 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">Manage Credit Limit</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e57 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e53 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e55 ">/FSCRtl/ManageCreditLimit/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d369355e57 ">Adds an Omniscript to the Action Launcher component.&nbsp;</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    To use the Manage Credit Limit service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    ​​The Manage Credit Limit service process uses the FSCRtl\_ManageCreditLimit and FSCRtl\_FetchCardLimits integration definitions. It calls the API to submit the client’s Manage Credit Limit request to the card management system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Manage Credit Limit service process. Use the Manage Credit Limit Omniscript as is, or customize it to meet your business needs.
- **[Clone the Manage Credit Limit Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_credit_limit_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Manage Credit Limit request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Manage Credit Limit Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_credit_limit_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Manage Credit Limit service process for customer interactions.
- **[Create a Manage Credit Limit Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_credit_limit_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Manage Credit Limit service process and enter the details to ensure users have a tailored and efficient way to manage credit limit.
- **[Add Data Attributes for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Manage Credit Limit service process has predefined data attributes. Create more data attributes based on your business needs.
- **[​​Create Document Types for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_document_types_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Set up document types that let your users select a supporting documentation type that confirms the client’s details, requesting a limit adjustment.
- **[Create a Decision Matrix for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_decision_matrix_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Create a decision matrix and add the Manage Credit Limit service process name and document types. The Manage Credit Limit Service process uses the Business Rules Engine to make rules using decision matrices and expression sets. These rules show a list of valid document types that a user can choose from. Document types are a list of supporting documentation that a user can request from a client to validate the new information.
- **[Create an Expression Set for the Manage Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_expression_set_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5)**  
    Create an expression set to read the values in the decision matrix and populate the values in the document type.
- **[Create a Manage Credit Limit Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_credit_limit_action.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Manage Credit Limit Omniscript, create an Action Launcher deployment that uses the service process template.  If you have an existing Action Launcher deployment, add the Manage Credit Limit Omniscript to it.
- **[​​Add the Manage Credit Limit Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_credit_limit_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    Add the Manage Credit Limit Action Launcher component to the account page layout to give your users quick access to the Manage Credit Limit Omniscript.
- **[Add the Manage Credit Limit Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_manage_credit_limit_action_to_the_card_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Manage Credit Limit Omniscript. Add the Manage Credit Limit action launcher component to the card record page to make it easier and faster for users to manage their card limits when needed.
- **[Configure State and Country or Territory Picklists for Managae Credit Limit Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_manage_credit_limit.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.