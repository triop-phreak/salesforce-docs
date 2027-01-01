---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f70ec45897fe6827049647d5833deb7581bb1d89eba6f3d332a1430e8af91bcd
title: Create a Stage Management Configuration for Party Profile Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_stage_management_configuration_for_party_profile_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c94021fcd01ffcefef2f6c624c82687fc2dba06d98823c6f997e307a98c7838
description: Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.
products:
  - Financial Services
release: "264"
---
# Create a Stage Management Configuration for Party Profile Stages

Use integration definitions, prebuilt flows, Omniscripts, and Stage Management to set up an efficient process to manage the stages of a party profile record in a loan origination workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237312e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">To create a stage management configuration for Applicant stages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">To clone and update Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">To add picklist values for the Stage field in the Applicant object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e69 ">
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
- [Add the picklist values required for the Stage field of the Party Profile object.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_picklist_values_required_for_loan_origination.htm&release=264.0.0&type=5 "Configure the required picklist values so that your users can collect and store the related data of loan application accurately.")
- [Review the example Stage Management plan for Party Profile.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")

1. Create a stage definition with Party Profile as the reference object and Stage as the reference object field.
    
    To know more about how to create stage definitions, see [Create a Stage Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&type=5&language=en_US).
2. Add transition stages.
    1. Select the stage definition that you created.
    2. Add the transition stages as shown in the table.
        
        To know more about how to add transition stages, see [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&type=5&language=en_US).
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237312e260">Transition From Stage</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237312e263">Transition To Stage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e260 ">Initiated</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Identity Verification</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e260 ">Identity Verification</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Risk Screening</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e260 ">Risk Screening</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Document Validation</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e260 ">Document Validation</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Risk Assessment</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e260 ">Risk Assessment</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Approval</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition From Stage" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d237312e260 ">On Hold</td>

                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Risk Screening</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Document Validation</td>

                  </tr>
                  <tr class="">
                    <td data-label="Transition To Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d237312e263 ">Approval</td>

                  </tr>
                </tbody>
              </table>
    3. Save your changes.
3. Set up stage transitions and step definitions for the party profile stages as shown in [Example: Stage Management Plan for Party Profile.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&release=264.0.0&type=5 "Define the stages for the Party Profile object. Use Stage Management to configure when and how you want a party profile record to move from one stage to another. Define the steps to be performed when a party profile record moves to a particular stage.")
    
    To know more about how to set up stage transitions and add step definitions, see [Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&type=5&language=en_US) and [Add Step Definitions.](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&type=5&language=en_US)
4. Activate the stage definition.