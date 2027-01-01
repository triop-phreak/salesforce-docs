---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 355efee440c0a6f1d089f074d22b83815410b8a80a7062cfc9f7bf9bdc8751cb
title: Setup and Configuration of the Transfer Funds to Own Account Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_and_configure_the_transfer_funds_to_own_account_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_and_configure_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b32d9b537280ce17406f054d5120f937b820ca743f04ebce730e72993513bfa5
description: Use the Service Process Studio to enable the Transfer Funds to Own Account service process to give your agents an easy-to-follow process for capturing a funds transfer request.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Transfer Funds to Own Account Service Process for Retail Banking

Use the Service Process Studio to enable the Transfer Funds to Own Account service process to give your agents an easy-to-follow process for capturing a funds transfer request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are the artifacts and components used for this process:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The prebuilt configuration for the Transfer Funds to Own Account service process and its fulfillment flow requires the FundTransferRequest object. This object is available only in the FSC Standard objects. If you use the FSC Managed Package objects, the prebuilt template is not supported. Instead, define a custom object for fund transfer requests, and build custom fulfillment flows and Apex integrations. Then, configure a new service process that uses your custom object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280124e77">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280124e80">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280124e83">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d280124e77 ">API Endpoints</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">For current account - /CurrentAccount/{accountId}/Payments/Initiate</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d280124e83 ">Calls the outbound API endpoints in MuleSoft (or other middleware) that
              the fulfillment flow uses to fulfill the request.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">For savings account - /SavingsAccount/{accountId}/Payments/Initiate</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">For home equity loan - /HomeEquityLoan/{accountId}/Payments/Initiate</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d280124e77 ">Integration Definitions</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">FSC_TransferFundsToOwnAccount</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d280124e83 ">Calls the API to submit a client’s request in the core banking
              system.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">FSC_GetBalanceDetails</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">Apex</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">fscserviceprocess.TransferFundsToOwnAccountIntegProvider</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">Implements the business logic required for the service process integration.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">&nbsp;</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">fscserviceprocess.AccountBalanceServiceIntegrationProvider</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">Omniscript</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">FSC/TransferFundstoOwnAccount</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">Gives a guided path for completing the request intake process.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">Flow Orchestrator Work Guide</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">Process Transfer Funds to Own Account Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">Activates record-triggered flow orchestrator whenever a request is made, attempts to
              process it, and acts based on the outcome.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">Service Process Template</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">Transfer Funds to Own Account</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">Creates a unique version of the service process from a predefined template.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e77 ">Action Launcher Deployment</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e80 ">/FSC/TransferFundstoOwnAccount/Multi-Language</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d280124e83 ">Adds Omniscript to the action launcher component.&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Retail Banking Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    To use the Transfer Funds to Own Account service process, assign the relevant permissions to your users
- **[Connect to MuleSoft and Create a Named Credential for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    The Transfer Funds to Own Account Service Process uses the `fscserviceprocess.TransferFundsToOwnAccountIntegProvider` and `fscserviceprocess.AccountBalanceServiceIntegrationProvider` integration definitions. It calls the API to submit the client’s fund transfer request in the core banking system. You can use these integration definitions, or create your own.
- **[Clone and Activate the Omniscript for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/TransferFundstoOwnAccount Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Transfer Funds to Own Account service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Transfer Funds to Own Account Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_transfer_funds_to_own_account_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Transfer Funds to Own Account Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Transfer Funds to Own Account request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Transfer Funds to Own Account Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_transfer_funds_to_own_account_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Transfer Funds to Own Account service process for customer interactions.
- **[Configure Required Fields for Fund Transfer Request](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_cnfig_fields_for_fndtrnsfer_rqst.htm&release=264.0.0&type=5)**  
    To indicate the transfer type, frequency, and status of a fund transfer request, activate the picklist values. Complete this step only if you're using FSC Standard objects. If you use FSC Managed Package objects, create a custom object to handle fund transfer requests.
- **[Create a Transfer Funds to Own Account Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_transfer_funds_to_own_account_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Transfer Funds to Own Account service process and enter the details.
- **[Add Data Attributes for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store information that a customer provides. The Transfer Funds to Own Account service process has predefined data attributes. However, to capture the recurring payment details associated with a fund transfer, add the Recurring Payment Option data attribute of type Base with the base object as Fund Transfer Request.
- **[Create a Transfer Funds to Own Account Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_transfer_funds_to_own_account_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Transfer Funds to Own Account Omniscript. If you have an existing action launcher deployment, add the Transfer Funds to Own Account Omniscript to it.
- **[Add the Action to the Person Account Page for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5)**  
    Add the Transfer Funds to Own Account action launcher component to the person account page layout to give your users quick access to the Transfer Funds to Own Account Omniscript.