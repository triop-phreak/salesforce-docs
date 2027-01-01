---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32a2c6c911ba6c15427191bd16137371a6a783e4d0be4070cb60f8e071b54940
title: Setup and Configuration of the Request Statement Copies Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_and_configure_the_request_statement_copies_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_and_configure_the_request_statement_copies_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 474c8f1bee8e2adbd6604654d88096b7369c9b942481c091c3b4cdd3a1bcaf2c
description: Use the Service Process Studio to enable the Request Statement Copies service process to give your agents an easy-to-follow process for capturing statement copies request.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Request Statement Copies Service Process for Retail Banking

Use the Service Process Studio to enable the Request Statement Copies service process to give your agents an easy-to-follow process for capturing statement copies request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are the artifacts and components used for this process:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62834e74">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62834e77">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62834e80">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d62834e74 ">API Endpoints</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">For current account - /CurrentAccount/{accountId}/Statement/Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d62834e80 ">Calls the outbound API endpoints in MuleSoft (or other middleware) that
              the fulfillment flow uses to fulfill the request.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">For savings account - /SavingsAccount/{accountId}/Statement/Request</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">For loan account - /Loan/{loanId}/Statement/Request</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">For auto loan account - /AutoLoan/{autoLoanId}/Statement/Request</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">For mortgage account - /Mortgage/{mortgageLoanId}/Statement/Request</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Integration Definition</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">FSC_RequestStatementCopies</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Calls the API to submit a client’s request in the core banking system.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Apex</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">fscserviceprocess.RequestStatementCopiesIntegPrvd</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Implements the business logic required for the service process integration.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Omniscript</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">FSC/RequestStatementCopies</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Gives a guided path for completing the request intake process.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Flow Orchestrator Work Guide</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">Process Request Statement Copies</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Activates record-triggered flow orchestrator whenever a request is made, attempts to
              process it, and acts based on the outcome.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Service Process Template</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">Request Statement Copies</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Creates a unique version of the service process from a predefined template.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e74 ">Action Launcher Deployment</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e77 ">/FSC/RequestStatementCopies/Multi-Language</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d62834e80 ">Adds Omniscript to the action launcher component.&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Retail Banking Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    To use the Request Statement Copies service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create an Integration Definition for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    The Request Statement Copies Service Process uses the `fscserviceprocess.RequestStatementCopiesIntegPrvd` integration definition. It calls the API to submit the client’s Statement Copies request in the core banking system. You can use this integration definition, or create your own.
- **[Clone and Activate the Omniscript for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/RequestStatementCopies Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Request Statement Copies service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Request Statement Copies Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_request_statement_copies_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Request Statement Copies Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Request Statement Copies request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Request Statement Copies Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_request_statement_copies_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Request Statement Copies service process for customer interactions.
- **[Create a Request Statement Copies Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_statement_copies_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Request Statement Copies service process and enter the details.
- **[Add Data Attributes for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    You can create data attributes to store information that a customer provides. The Request Statement Copies service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Create a Request Statement Copies Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_request_statement_copies_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Request Statement Copies Omniscript. If you have an existing action launcher deployment, add the Request Statement Copies Omniscript to it.
- **[Add the Action to the Person Account Page for the Request Statement Copies Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5)**  
    Add the Request Statement Copies action launcher component to the person account page layout to give your users quick access to the Request Statement Copies Omniscript.