---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfeb0ea1229c0b0ae9b375f844931f643224d3fd8170377e6de731701890e545
title: Setup and Configuration of the Report First Notice of Loss for Homeowners Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_setup_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_setup_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db105a05cfd42ee71b9da2a1fd6eb1e436d10837b5d453515054c78595e7f9e
description: Use Service Process Studio to enable the Report First Notice of Loss for Homeowners service process to give your service reps a simple workflow for capturing customer requests to report the First Notice of Loss for Homeowners.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Report First Notice of Loss for Homeowners Service Process

Use Service Process Studio to enable the Report First Notice of Loss for Homeowners service process to give your service reps a simple workflow for capturing customer requests to report the First Notice of Loss for Homeowners.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34878e72">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34878e75">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34878e78">What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e72 ">Apex</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e75 ">PropertyFNOLHelperFunctions</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e78 ">Implements the business logic required for the service process
            integration.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e72 ">Omniscript</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e75 ">
            <p>FSCINS/FNOLHomeInsurancePropertyDamageQuestionnaire
            </p>
            <p>And</p>
            <p style="margin-bottom:0;">FSCINS/FNOLHomeOwnersInsurance</p>
          </td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e78 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
            middleware).</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e72 ">Flow Orchestrator Work Guide</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e75 ">
            <p style="margin-bottom:0;">Process Report First Notice of Loss for Homeowners</p>
          </td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e78 ">Orchestrates the request processing flow, triggered by a record update, and takes
            action based on the outcome.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e72 ">Service Process Template</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e75 ">Report First Notice of Loss for Homeowners</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e78 ">Creates a unique version of the service process from a predefined
            template.</td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e72 ">Action Launcher Deployment</td>

          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e75 ">/FSCINS/FNOLHomeOwnersInsurance/Multi-Language</td>

          <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d34878e78 ">Adds an Omniscript to the Action Launcher component.</td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions for the Report First Notice of Loss for Homeowners Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_assign_permissions.htm&release=264.0.0&type=5)**  
    To use the Report First Notice of Loss for Homeowners service process, assign the relevant permissions to your users.
- **[Add Assessment Questions in the Report First Notice of Loss for Homeowners Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_home_fnol_questions.htm&release=264.0.0&type=5)**  
    Help your service reps capture accurate claim details from homeowners using a pre-built discovery framework sample questionnaire for First Notice of Loss request.
- **[Clone the Omniscript for the Report First Notice of Loss for Homeowners Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_clone_activate_omniscript.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Report First Notice of Loss for Homeowners service process. Use the Omniscript as it is, or customize it to meet your business needs.
- **[Clone the Report First Notice of Loss for Homeowners Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a First Notice of Loss for Homeowners request for a client. You can customize the flow to meet your business needs.
- **[Create a Report First Notice of Loss for Homeowners Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_create_service_process_from_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Report First Notice of Loss for Homeowners service process to provide a personalized and seamless experience for your users.
- **[Create a Report First Notice of Loss for Homeowners Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_create_action.htm&release=264.0.0&type=5)**  
    Create an action launcher deployment that uses the service process template to give your users quick access to the First Notice of Loss for Homeowners Omniscript. If you have an existing action launcher deployment, add the First Notice of Loss for Homeowners Omniscript to it.
- **[​​Add the Report First Notice of Loss for Homeowners Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_add_action_record_page.htm&release=264.0.0&type=5)**  
    Add the Report First Notice of Loss for Homeowners action launcher component to the account page layout to give your users quick access to the Report First Notice of Loss for Homeowners Omniscript.
- **[Add the Report First Notice of Loss for Homeowners Action to the Policy Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_add_action_policy_record_page.htm&release=264.0.0&type=5)**  
    To enable your users to quickly access the Report First Notice of Loss for Homeowners Omniscripts, add the Report First Notice of Loss for Homeowners action launcher to the policy record page layout.
- **[Configure State and Country or Territory Picklists for Report First Notice of Loss for Homeowners Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_configure_state_country_picklists.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with existing state, country, and territory data and customizations.