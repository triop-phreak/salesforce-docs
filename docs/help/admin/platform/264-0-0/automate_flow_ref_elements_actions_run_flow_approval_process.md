---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2cc26d25569ffdd962615258d05b24df7ee679fb1bf9fa7dc61c3b6630d98a5
title: Request an Approval Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_run_flow_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_run_flow_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f4b5e9441241190f1ce59444d79f275370d9181c79123d96265df58068d5e21
description: Run an active, autolaunched flow approval process with the specified inputs asynchronously. This action doesn’t submit a record for approvals that use Classic Approval Processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Request an Approval Action

Run an active, autolaunched flow approval process with the specified inputs asynchronously. This action doesn’t submit a record for approvals that use Classic Approval Processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

## Special Access Rules

- This action requires that you turn on Flow Approval Processes.

In Flow Builder, add an Action element to your flow. In the Action properties panel, select the **Flow Approval Processes** folder, and then select the name of the active, autolaunched flow approval process to run from the flow.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip The API name of valid, active, autolaunched flow approval processes begin with requestApproval.

## Set Timeout Length

Actions that run asynchronously in flows have 2 paths: Completed and Timed Out.

 
| Field | Description |
| --- | --- |
| **Amount of Time** | Optional. The maximum amount of time to pause the flow while waiting for the flow approval process to complete. The default timeout length is 1 day. |

## Set Input Values for the Selected Flow Approval Process

Each flow approval process has at least 3 inputs that all autolaunched flow approval processes contain. A flow approval process can also contain other inputs.

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71879e141">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71879e144">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e141 ">
              <strong class="uicontrol">Record ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e144 ">
              <p style="margin-bottom:0;">Required. The ID of the record to submit for approval. Open approval work items for this
                record appear in the Orchestration Work Guide component after you add the component to the
                record page layout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e141 ">
              <strong class="uicontrol">Submitter ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e144 ">Required. The ID of the user submitting the approval.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e141 "><strong class="uicontrol">Submission Comments</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e144 ">Comments about the approval.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

Each flow approval process contains at least 2 outputs. A flow approval process can also contain other outputs, depending on its version definition.

 
| Output Parameter | Description |
| --- | --- |
| **Correlation ID** | The ID that correlates to the asynchronous response. For internal use only. |
| **Orchestration Run ID** | The ID of the orchestration run that this action creates. The orchestration run is a run-time instance of the specified approval process. |

## Usage

This action is available in flow running API version 64.0 and later.

Set a timeout that gives the flow approval process enough time to complete as expected before timing out.

Inputs specific to the selected flow approval process appear after the required input values. The Process Simple Approval flow approval process has 2 more inputs. When a selected flow approval process uses these inputs, they appear by label. The action lists all other process-specific inputs by the input variable's API name.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71879e274">Input Variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71879e277">Input Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71879e280">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e274 "><code>firstApprover</code></td>

            <td data-label="Input Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e277 "><strong class="uicontrol">Selected Approver</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e280 ">
              <p>The designated user, group, or queue to act as the reviewer for one or more approval
                steps. Valid values are:</p>
              <ul>
                <li>The username of an active user</li>

                <li>The API name of a public group</li>

                <li>The API name of a queue</li>

                <li>The API name of a resource that contains a username, a group API name, or a queue API
                  name at run time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e274 "><code>submissionInfo</code></td>

            <td data-label="Input Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e277 "><strong class="uicontrol">Submission Information</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71879e280 ">Information about the record to submit for approval.</td>

          </tr>
        </tbody>
      </table>

If an active, autolaunched flow approval processes assigns one or more approval steps to a Resource assignee type, it requires at least one input variable. The input variable must contain the username of an active user, the API name of a public group, or the API name of a queue.

#### See Also

- [Submit for Approval Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_approval.htm&release=264.0.0&type=5 "Submit one Salesforce record for approval using Classic Approval Processes. This action doesn't submit a record for approval using Flow Approval Processes.")