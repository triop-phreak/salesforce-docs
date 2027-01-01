---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a91ca89970ea3fee25f9c111e1cccc7b9f8389e87a6e9290c78c993750c0ec
title: Create a Stage Management Configuration for Application Form Record Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_flows_and_integrations_in_stage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_and_integrations_in_stage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f6330bb1784a1914502ffcaeb3c0ff5733b5c161e7ea8128afb164dc52108c5
description: Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.
products:
  - Financial Services
release: "264"
---
# Create a Stage Management Configuration for Application Form Record Stages

Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of an application form record in a loan origination workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85147e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">To create a stage management configuration for Applicant stages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p>Stage Management User</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard </p>
              <p>OR Financial Services Cloud Extension OR </p>
              <p style="margin-bottom:0;">FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">To clone and update Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">To add picklist values for the Stage field in the Applicant object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e72 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard </p>
              <p>OR Financial Services Cloud Extension OR </p>
              <p style="margin-bottom:0;">FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Set up integrations for loan origination services.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_configure_integration_definition_endpoints.htm&release=264.0.0&type=5 "Set up and configure integration definitions to connect with the APIs of your preferred external service providers. Each integration definition contains details of how to call an external endpoint for a specific loan origination service.")
- [Review the flows to automate workflows in Digital Lending—India.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_automate_workflows_digital_lending_india.htm&release=264.0.0&type=5 "When you enable Digital Lending—India, you get access to certain prebuilt flows that you can configure to automate the workflows in a loan origination process. Activate the record-triggered flows before you use them.")
- [Turn on Stage Management in your Salesforce instance.](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&type=5&language=en_US)
- [Add the picklist values required for the Stage field of the Applicant object.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_picklist_values_required_for_loan_origination.htm&release=264.0.0&type=5 "Configure the required picklist values so that your users can collect and store the related data of loan application accurately.")
- [Review the example Stage Management plan for Application Form.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")

1. Create a stage definition with Application Form as the reference object and Stage as the reference object field.
    
    To know more about how to create stage definitions, see [Create a Stage Definition.](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&type=5&language=en_US)
2. Add transition stages.
    1. Select the stage definition that you created.
    2. Add the transition stages as shown in the table.
        
        To know more about how to add transition stages, see [Set Up Stage Transitions.](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&type=5&language=en_US)
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85147e261">Transition From Stage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85147e264">Transition To Stage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d85147e261 ">Initiated</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Intake</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Submitted</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d85147e261 ">Intake</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">In Progress</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Submitted</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e261 ">In Progress</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Submitted</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e261 ">Submitted</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">In Review</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d85147e261 ">In Review</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Detailed Data Entry</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Underwriting</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d85147e261 ">Detailed Data Entry</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">In Review</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Underwriting</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d85147e261 ">Underwriting</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Approved</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Rejected</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">On Hold</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d85147e261 ">On Hold</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Approved</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Rejected</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e261 ">Approved</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Operations</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e261 ">Operations</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d85147e264 ">Book to Core</td>

                  </tr>
                </tbody>
              </table>
    3. Save your changes.
3. Set up stage transitions and step definitions for the party profile stages as shown in [Example: Stage Management Plan for Application Form.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_application_form.htm&release=264.0.0&type=5 "Define the stages for the Application Form object. Use Stage Management to configure when and how you want an application form record to move from one stage to another. Define the steps to be performed when an application form record moves to a particular stage.")
    
    To know more about how to set up stage transitions and add step definitions, see [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&type=5&language=en_US) and [Add Step Definitions.](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&type=5&language=en_US)
4. Activate the stage definition.