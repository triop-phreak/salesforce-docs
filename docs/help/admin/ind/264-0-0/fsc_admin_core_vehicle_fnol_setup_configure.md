---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 237e92aebb9e5a5f837644e3b2c165ebb67bd96af8621ab7895020c59a6e7ecf
title: Setup and Configuration of the Initiate Vehicle First Notice of Loss Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_vehicle_fnol_setup_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_setup_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 691e2cc7112d0aaccef5cc2ab620e6177aa5c9372abff579679a1a6a41df8563
description: Help your service reps to record important details of an auto claim by enabling the Initiate Vehicle First Notice of Loss service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Initiate Vehicle First Notice of Loss Service Process

Help your service reps to record important details of an auto claim by enabling the Initiate Vehicle First Notice of Loss service process through Service Process Studio.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136515e72">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136515e75">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136515e78">What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e72 ">Omniscript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e75 ">FSCINS/FirstNoticeOfLoss</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e78 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
            middleware).</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e72 ">Flow Orchestrator Work Guide</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e75 ">
            <p>Name: Process FSC INS Initiate Vehicle First Notice of Loss</p>
            <p style="margin-bottom:0;">API Name: FSCINSVehicleFNOL</p>
          </td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e78 ">Orchestrates the request processing flow, triggered by a record update, and takes
            action based on the outcome.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e72 ">Service Process Template</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e75 ">FirstNoticeOfLoss</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e78 ">Creates a unique version of the service process from a predefined
            template.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e72 ">Action Launcher Deployment</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e75 ">/FSCINS/FirstNoticeOfLoss/Multi-Language</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d136515e78 ">Adds an Omniscript to the
            Action
            Launcher component.</td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions for the Initiate Vehicle First Notice of Loss Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Initiate Vehicle First Notice of Loss service process, assign the relevant permissions to your users.
- **[Clone the Omniscript for the Initiate Vehicle First Notice of Loss Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Initiate Vehicle First Notice of Loss service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Initiate Vehicle First Notice of Loss Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions for submitting the Initiate Vehicle First Notice of Loss request for a client. Customize the flow to meet your business needs.
- **[Include Your Company Logo in Initiate Vehicle First Notice of Loss Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_incorporate_company_logo.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Initiate Vehicle First Notice of Loss service process for customer interactions.
- **[Create an Initiate Vehicle First Notice of Loss Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Initiate Vehicle First Notice of Loss service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Initiate Vehicle First Notice of Loss Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_add_data_attributes.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Initiate Vehicle First Notice of Loss service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create an Initiate Vehicle First Notice of Loss Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_create_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the Initiate Vehicle First Notice of Loss Omniscript. If you already have an action launcher deployment, add the Initiate Vehicle First Notice of Loss Omniscript to it.
- **[​​Add the Initiate Vehicle First Notice of Loss Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_add_action_record_page.htm&release=264.0.0&type=5)**  
    To enable your users to quickly access the Initiate Vehicle First Notice of Loss Omniscript, add the Initiate Vehicle First Notice of Loss action launcher to the account page layout.
- **[Add the Initiate Vehicle First Notice of Loss Action to the Policy Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_add_action_policy_record_page.htm&release=264.0.0&type=5)**  
    To enable your users to quickly access the Initiate Vehicle First Notice of Loss Omniscript, add the Initiate Vehicle First Notice of Loss action launcher to the policy record page layout.
- **[Configure State and Country or Territory Picklists For Initiate Vehicle First Notice of Loss](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_configure_state_country_picklists.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country or Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.