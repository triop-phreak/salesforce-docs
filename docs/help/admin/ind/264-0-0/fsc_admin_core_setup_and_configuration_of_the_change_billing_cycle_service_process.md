---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c5bbe5ff0f63e73ce7f54f6664793af7cb802fb1e29f4dc93fa70c420d95c1
title: Setup and Configuration of the Change Billing Cycle Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_change_billing_cycle_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04e6df8a2104b2c33b68383402b5c232eadc6200129af20a7b140008d197f423
description: To give your service reps an easy-to-follow process for adjusting the payment due date or statement calculation date, enable the Change Billing Cycle service process by using Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Change Billing Cycle Service Process

To give your service reps an easy-to-follow process for adjusting the payment due date or statement calculation date, enable the Change Billing Cycle service process by using Service Process Studio.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188739e60">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188739e62">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188739e64">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e60 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">/CreditCard/{creditCardId}/Update</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e64 ">Triggers the fulfillment flow to process the request in MuleSoft (or
              other middleware).</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">/CreditCard/{creditCardId}/Retrieve</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e60 ">Integration Definition</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">FSCRtl_ChgBillCycl</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e64 ">Calls the API to submit a client’s request in the card banking
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">FSCRtl_ChgBillCyclFetchCardBillingDetails</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e60 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">fscserviceprocess.FSCRtlChgBillCyclIntegProvider</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d188739e64 ">Implements the business logic required for the service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">fscserviceprocess.FSCRtlChgBillCyclFetchCardBillingDetails</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e60 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">FSCRtl/ChangeBillingCycle</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e64 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e60 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">Process Change Billing Cycle</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e64 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e60 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">Change Billing Cycle</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e64 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e60 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e62 ">/FSCRtl/ChangeBillingCycle/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d188739e64 ">Adds an Omniscript to the
              Action
              Launcher
              component.</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5)**  
    To use the Change Billing Cycle service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5)**  
    The Change Billing Cycle service process uses the FSCRtl\_ChgBillCycl and FSCRtl\_ChgBillCyclFetchCardBillingDetails integration definitions. It calls the API to submit the client’s Change Billing Cycle request to the card management system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Change Billing Cycle service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Change Billing Cycle Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_change_billing_cycle_salesforce_flow.htm&release=264.0.0&type=5)**  
    Give your users the step-by-step instructions for submitting a Change Billing Cycle request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Change Billing Cycle Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_change_billing_cycle_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Change Billing Cycle service process for customer interactions.
- **[Create a Change Billing Cycle Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_change_billing_cycle_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Change Billing Cycle service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_change_billing_cycle_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Change Billing Cycle service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Change Billing Cycle Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_change_billing_cycle_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Change Billing Cycle Omniscript. If you have an existing action launcher deployment, add the Change Billing Cycle Omniscript to it.
- **[Add the Change Billing Cycle Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_change_billing_cycle_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Change Billing Cycle Omniscript, add the Change Billing Cycle action launcher component to the account page layout.
- **[Add the Change Billing Cycle Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_change_billing_cycle_action_to_the_card_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Change Billing Cycle Omniscript to ensure that users can easily and swiftly manage their billing cycle.
- **[Configure State and Country or Territory Picklists for Change Billing Cycle Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_change_billing_cycle.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configure picklists to ensure continuity and data integrity with existing state, country, and territory data and customizations.