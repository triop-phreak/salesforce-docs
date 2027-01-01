---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a911dcb98954c25923ded7590251d8d6b8cc34a824dc2910adde63c3b97ae6ff
title: Troubleshoot Issues During the Onboarding Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_handle_exceptions_during_the_onboarding_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_handle_exceptions_during_the_onboarding_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ffec56e404c0d54dfd30c4017fe1d5add23168a4e4294fbcd71fde98d7be592
description: When an error or exception occurs during the execution of a flow orchestration, the flow is transferred to the Exception Handling stage. A Process Exception record is created and the Flow Orchestration Instance Related Object stage is set to Fix Exceptions.
products:
  - Financial Services
release: "264"
---
# Troubleshoot Issues During the Onboarding Process

When an error or exception occurs during the execution of a flow orchestration, the flow is transferred to the Exception Handling stage. A Process Exception record is created and the Flow Orchestration Instance Related Object stage is set to Fix Exceptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110689e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110689e69 ">To open, edit, or create an orchestration in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110689e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110689e69 ">To edit the Flow Orchestration Instance Related Object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110689e69 ">Create and Edit on Flow Orchestration Instance Related Object</td>

          </tr>
        </tbody>
      </table>

The Onboarding: Process Flow Execution Errors flow, creates a Process Exception record to process flow execution errors and updates the status of the Flow Orchestration Instance Related Obj record to Fix Exceptions. The flow orchestration waits for the admin to update the stage of the Flow Orchestration Instance Related Obj stage to either Restarted or Finished with Errors.

If the admin updates the stage to Restarted, the flow orchestration resumes the same instance of the orchestration from the stage where it failed. If the admin updates the stage to Finished With Errors, the flow orchestration ends.

When the stage of the Flow Orchestration Instance Related Object is updated from Finished With Errors to Restarted, the Onboarding: Set Orchestration Conditions to Restart or Resume Flow Orchestration Instance flow creates an instance of the flow orchestration to restart the onboarding process.

To troubleshoot a Flow Orchestration [Troubleshoot Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot.htm&type=5&language=en_US).

Onboarding: Process an Application Form to Onboard a New Applicant and Onboarding: Process a Party Profile to Onboard a New Applicant are the two flow orchestrations provided for onboarding applicants.