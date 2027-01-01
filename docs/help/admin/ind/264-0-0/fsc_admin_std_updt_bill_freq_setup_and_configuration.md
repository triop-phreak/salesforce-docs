---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 010968ce55bfab58cf5588b76d8b6a0896f6fe6851df6d60ea43407e3c49a99d
title: Setup and Configuration of the Update Billing Frequency Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_updt_bill_freq_setup_and_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_setup_and_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c772d6212684d4acb4f60cbae6205bee45c77c3736f927150cfc2a736bc1fc6
description: Use Service Process Studio to enable the Update Billing Frequency service process to give your service reps a simple workflow for capturing customer requests to update the billing frequency.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Update Billing Frequency Service Process

Use Service Process Studio to enable the Update Billing Frequency service process to give your service reps a simple workflow for capturing customer requests to update the billing frequency.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313456e72">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313456e75">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313456e78">What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">API Endpoint</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">/api/policies/{policyId}/billing-frequency</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
            middleware).</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Integration Definition</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">FSCINS_UpdateBillingFrequency</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Calls the API to submit a client’s request in the core banking system.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Apex</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">
            <p>UpdateBillingFrequencyHelperFunctions</p>
            <p style="margin-bottom:0;">And</p>
            <p style="margin-bottom:0;">UpdateBillingFrequencyIntegPrvd</p>
          </td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Implements the business logic required for the service process
            integration.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Omniscript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">FSCINS_UpdateBillingFrequency</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Gives a guided path for completing the request intake process.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Flow Orchestrator Work Guide</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">Process Update Billing Frequency</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Orchestrates the request processing flow, triggered by a record update, and takes
            action based on the outcome.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Service Process Template</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">Update Billing Frequency</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Creates a unique version of the service process from a predefined
            template.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e72 ">Action Launcher Deployment</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e75 ">/FSCINS/UpdateBillingFrequency/Multi-Language</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d313456e78 ">Adds an Omniscript to the Action Launcher component.</td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions for the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Update Billing Frequency service process, assign the relevant permissions to your users.
- **[Connect to MuleSoft and Create a Named Credential for the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_connect_to_mulesoft_create_named_credential.htm&release=264.0.0&type=5)**  
    Turn on Financial Services Cloud Integrations and connect your insurance management system to Salesforce.
- **[Create an Integration Definition for the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_create_integration_definition.htm&release=264.0.0&type=5)**  
    The Update Billing Frequency service process uses the FSCINS\_UpdateBillingFrequency integration definition. It calls the API to submit the client’s update billing frequency request to the insurance management system. You can use this integration definition, or create your own.
- **[Clone the Omniscript for the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_clone_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Update Billing Frequency service process. Use the Omniscript as it is, or customize it to meet your business needs.
- **[Clone the Update Billing Frequency Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_clone_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a billing frequency update request for a client. You can customize the flow to meet your business needs.
- **[Include Your Company Logo in Update Billing Frequency Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_incorporate_your_company_logo.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Update Billing Frequency service process for customer interactions.
- **[Create a Update Billing Frequency Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Update Billing Frequency service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Update Billing Frequency Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_add_data_attributes.htm&release=264.0.0&type=5)**  
    Create data attributes to store information that a customer provides. The Update Billing Frequency service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Update Billing Frequency Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_create_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Update Billing Frequency Omniscript. If you have an existing action launcher deployment, add the Update Billing Frequency Omniscript to it.
- **[​​Add the Update Billing Frequency Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_add_action.htm&release=264.0.0&type=5)**  
    Add the Update Billing Frequency action launcher component to the account page layout to give your users quick access to the Update Billing Frequency Omniscript.