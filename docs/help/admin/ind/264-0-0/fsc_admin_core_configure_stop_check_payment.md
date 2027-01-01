---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51e8f92159b020cd35e63b62860dc465a59828dd23fb8b39dc92177b73ac764b
title: Setup and Configuration of the Stop Check Payment Service Process for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_configure_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70cff48a9debc2e1fc8f2dc56e94743516d19c487c6370c4b065adee7587dcc3
description: Use the Service Process Studio to enable the Stop Check Payment service process to give your agents an easy-to-follow process for capturing stop check payment requests of your customers.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Stop Check Payment Service Process for Retail Banking

Use the Service Process Studio to enable the Stop Check Payment service process to give your agents an easy-to-follow process for capturing stop check payment requests of your customers.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182985e74">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182985e77">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182985e80">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d182985e74 ">API Endpoints</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">For current account - /CurrentAccount/{accountId}/IssuedDevice/Update</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d182985e80 ">Calls the outbound API endpoints in MuleSoft (or other middleware)
              that the fulfillment flow uses to fulfill the request.</td>

          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">For savings account - /SavingsAccount/{accountId}/IssuedDevice/Update</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Integration Definition</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">FSC_StopCheckPayment</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Calls the API to submit a client’s request in the core banking system.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Apex</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">fscserviceprocess.StopCheckPaymentIntegrationProvider</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Implements the business logic required for the service process
              integration.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Omniscript</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">FSC/StopCheckPayment</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Gives a guided path for completing the request intake process.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Flow Orchestrator Work Guide</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">Process Stop Check Payment Request</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Activates record-triggered flow orchestrator whenever a request is made,
              attempts to process it, and acts based on the outcome.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Service Process Template</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">Stop Check Payment</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Creates a unique version of the service process from a predefined
              template.</td>

          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e74 ">Action Launcher Deployment</td>

            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e77 ">/FSC/StopCheckPayment/Multi-Language</td>

            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d182985e80 ">Adds Omniscript to the action launcher component.&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_to_stop_check_payment.htm&release=264.0.0&type=5)**  
    To use the Stop Check Payment service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_mulesoft_for_stop_check_payment.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
- **[Create an Integration Definition for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_stop_check_payment.htm&release=264.0.0&type=5)**  
    The Stop Check Payment Service Process uses the `fscserviceprocess.StopCheckPaymentIntegrationProvider` integration definition. It calls the API to submit the client’s stop check payment request in the core banking system. You can use this integration definition, or create your own.
- **[Clone and Activate the Omniscript for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_omniscript_for_stop_check_payment.htm&release=264.0.0&type=5)**  
    Clone and activate the FSC/StopCheckPayment Omniscript. This Omniscript gives your users a guided path for completing the request intake process in the Stop Check Payment service process. Use the Omniscript as it is, or customize it to meet the needs of your business.
- **[Clone and Activate the Stop Check Payment Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_stop_check_payment_salesforce_flow.htm&release=264.0.0&type=5)**  
    Use the Process Stop Check Payment Request Salesforce Flow Orchestration to show your users the step-by-step instructions to submit a Stop Check Payment request for a client. You can customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Stop Check Payment Service Process Communications for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_company_logo_in_stop_check_payment.htm&release=264.0.0&type=5)**  
    Use your company logo in an Email template and use it with the Stop Check Payment service process for customer interactions
- **[Create a Stop Check Payment Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_stop_check_payment_serviceprocess_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Stop Check Payment service process and enter the details.
- **[Add Data Attributes for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_data_attributes_stop_check_payment.htm&release=264.0.0&type=5)**  
    You can create data attributes to store information that a customer provides. The Stop Check Payment service process has predefined data attributes. You can create more as needed to meet the needs of your business.
- **[Create a Stop Check Payment Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_stop_check_payment_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Stop Check Payment Omniscript. If you have an existing action launcher deployment, add the Stop Check Payment Omniscript to it.
- **[Add the Action to the Person Account Page for the Stop Check Payment Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_action_launcher_for_stop_check_payment.htm&release=264.0.0&type=5)**  
    Add the Stop Check Payment action launcher component to the person account page layout to give your users quick access to the Stop Check Payment Omniscript.