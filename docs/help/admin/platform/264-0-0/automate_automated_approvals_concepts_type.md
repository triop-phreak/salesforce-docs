---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 648804809cfb776386d4cd45fac2efcecc436dcff17c3a3707d0c451d111ce7d
title: Flow Approval Process Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_concepts_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ceff854d5fe3b737219eb3422501de0224d61833fa798db446459c9112e8d86
description: The type of a flow approval process determines how it's triggered and who can start it. Determine which type to use based on what starts the approval process and how much control you need over when it runs.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Approval Process Types

The type of a flow approval process determines how it's triggered and who can start it. Determine which type to use based on what starts the approval process and how much control you need over when it runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

All flow approval processes have steps grouped within a series of stages. Approval steps contain a screen flow and can require user interaction. Background steps contain an autolaunched flow and don't require user interaction. A flow approval process type affects how a flow approval process starts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191284e64">Flow Approval Process Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191284e67">Available Distribution Methods</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191284e70">When to Use</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow Approval Process Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e64 ">Autolaunched Flow Approval Process (No Trigger)</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e67 ">
            <ul>
              <li>Custom Apex classes</li>

              <li>Custom buttons or custom links</li>

              <li>REST API</li>

              <li>Autolaunched flows that use the dynamic <a href="https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_run_flow_approval_process.htm&amp;release=264.0.0&amp;type=5" title="Run an active, autolaunched flow approval process with the specified inputs asynchronously. This action doesn’t submit a record for approvals that use Classic Approval Processes."> Request an Approval</a> action</li>

            </ul>
          </td>

          <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e70 ">Use when users manually initiate approval requests, or when another process or
            external system determines when to submit for approval. Best for scenarios where a
            user decision or a complex condition—not just a record save—controls when the
            submission happens.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Approval Process Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e64 ">Record-Triggered Flow Approval Process</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e67 ">A record-triggered flow approval process runs only when a record is created or
            updated.</td>

          <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e70 ">Use to start the approval automatically based on record changes, without any user
            action to submit. Best for automating compliance or review workflows where a record
            meeting certain criteria—such as a large expense report or a contract value that's
            more than a threshold—always requires approval.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Approval Process Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e64 ">External System Change-Triggered Flow Approval Process</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e67 ">An external system change-triggered flow approval process runs only when data
            changes in a supported external system.</td>

          <td data-label="When to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d191284e70 ">
            <p>Use when changes in a connected external system and not Salesforce record changes
              or user actions trigger the approval process.</p>
            <p style="margin-bottom:0;"> Requires the MuleSoft for Flow
              add-on.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Choosing a Flow Approval Process Type

Before you build, consider what triggers the approval and who controls when it starts.

 
| If the Approval Starts When... | Use This Type |
| --- | --- |
| A user decides to submit | Use an **Autolaunched Flow Approval Process**. You add a button or link to the record page, or start the approval from Apex or a flow. Users control when to submit, and the approval doesn't run automatically. For example, a sales rep manually submits a discount request after deciding the deal needs approval. |
| A record is saved | Use a **Record-Triggered Flow Approval Process**. The approval runs automatically when a record is created or updated and meets the entry criteria. Users don't take any additional action to start the approval process. For example, when an opportunity's discount exceeds 20%, an approval process automatically starts to get manager sign-off. |
| Data changes in an external system | Use an **External System Change-Triggered Flow Approval Process**. The approval runs when a change occurs in a connected external system via MuleSoft. For example, a purchase order update in an enterprise resource planning (ERP) system triggers an approval process in Salesforce. Requires the MuleSoft for Flow add-on. |

#### See Also

- [Approval Steps](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_approval_step.htm&release=264.0.0&type=5 "Approval steps require user interaction and create approval actions that assigned approvers or delegates can complete asynchronously. Approvers can complete reviews without running the associated flow, so include only actions directly relevant to the approval work item. Use a background step after the approval step to update related records or send other notifications.")
- [Create a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_create_a_flow_approval_process.htm&release=264.0.0&type=5 "Create autolaunched flow approval processes in the Approvals app. In Setup, create autolaunched or record-triggered flow approval processes.")
- [Make Autolaunched Flow Approval Processes Available to Users](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5 "Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.")