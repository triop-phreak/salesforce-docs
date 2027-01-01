---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24ee94d7c027b5e1a3aa3829aedcfc26cc36235a2bfba893f1bcd456aa1d5ee5
title: Setup and Configuration of the Manage Standing Instructions Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_set_up_and_configure_the_manage_standing_instructions_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_set_up_and_configure_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618722a709b3561f12767994eb216d78a2efb8e4a464b9bafe89efcf1e69d2e6
description: Use the Service Process Studio to enable the Manage Standing Instructions service process to give your agents an easy-to-follow process for capturing standing instructions from your customers.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Manage Standing Instructions Service Process for Retail Banking

Use the Service Process Studio to enable the Manage Standing Instructions service process to give your agents an easy-to-follow process for capturing standing instructions from your customers.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288421e74">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288421e77">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288421e80">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d288421e74 ">API Endpoints</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">
              <p>Retrieve standing instructions -</p>
              <ul>
                <li>/CurrentAccount/{accountId}/Payments/Retrieve</li>
                <li>/​​SavingsAccount/{accountId}/Payments/Retrieve</li>
              </ul>
            </td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d288421e80 ">Calls the outbound API endpoints in MuleSoft (or other middleware) that
              the fulfillment flow uses to fulfill the request.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">
              <p>Add standing instructions - </p>
              <ul>
                <li>/CurrentAccount/{accountId}/Payments/Initiate</li>
                <li>/​​SavingsAccount/{accountId}/Payments/Initiate</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">
              <p>Modify standing instructions - </p>
              <ul>
                <li>/CurrentAccount/{accountId}/Payments/{paymentId}/Update</li>
                <li>/​​SavingsAccount/{accountId}/Payments/{paymentId}/Update</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">
              <p>Cancel standing instructions -</p>
              <ul>
                <li>/CurrentAccount/{accountId}/Payments/{paymentId}/Update</li>
                <li>/​​SavingsAccount/{accountId}/Payments/{paymentId}/Update</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d288421e74 ">Integration Definitions</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">FSC_ManageStandingInstructions</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d288421e80 ">Calls the API to submit a client’s request in the core banking
              system.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">FSC_GetRecurringTransactions</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d288421e74 ">Apex</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">fscserviceprocess.ManageStandingInstructionsIntegPrvd</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d288421e80 ">Implements the business logic required for the service process
              integration.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">fscserviceprocess.RecurringTransactionsServiceIntegPrvd</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e74 ">Omniscript</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">FSC/ManageStandingInstructions</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e80 ">Gives a guided path for completing the request intake process.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e74 ">Flow Orchestrator Work Guide</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">Process Manage Standing Instructions Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e80 ">Activates record-triggered flow orchestrator whenever a request is made, attempts to
              process it, and acts based on the outcome.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e74 ">Service Process Template</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">Manage Standing Instructions</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e80 ">Creates a unique version of the service process from a predefined template.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e74 ">Action Launcher Deployment</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e77 ">/FSC/ManageStandingInstructions/Multi-Language</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d288421e80 ">Adds Omniscript to the action launcher component.&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Manage Standing Instructions Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    To use the Manage Standing Instructions service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create Integration Definitions for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    The Manage Standing Instructions Service Process uses the `fscserviceprocess.ManageStandingInstructionsIntegPrvd` and `fscserviceprocess.RecurringTransactionsServiceIntegPrvd` integration definitions. It calls the API to submit the client’s standing instructions request in the core banking system. You can use these integration definitions, or create your own.
- **[Clone and Activate the Omniscript for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/ManageStandingInstructions Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Manage Standing Instructions service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Manage Standing Instructions Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_manage_standing_instructions_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Manage Standing Instructions Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Manage Standing Instructions Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_manage_standing_instructions_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Manage Standing Instructions service process for customer interactions.
- **[Create a Manage Standing Instructions Service Process for Retail Banking from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_standing_instructions_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Manage Standing Instructions service process and enter the details.
- **[Add Data Attributes for the Manage Standing Instructions Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    You can create data attributes to store information that a customer provides. The Manage Standing Instructions service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Create a Manage Standing Instructions Action for Retail Banking Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_manage_wealth_standing_instructions_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Manage Standing Instructions Omniscript. If you have an existing action launcher deployment, add the Manage Standing Instructions Omniscript to it.
- **[Add the Action to the Person Account Page for the Manage Standing Instructions Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_action_to_the_person_account_page_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5)**  
    Add the Manage Standing Instructions action launcher component to the person account page layout to give your users quick access to the Manage Standing Instructions Omniscript.