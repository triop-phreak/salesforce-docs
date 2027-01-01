---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6239f69fda57b6ce19a2b0576bee4acdb6cddb760e93da8a5792f62e28868c
title: Create Flow Approval Process Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_create_flow_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_create_flow_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7f6c1b9bb52b53bc21b7841d9b748da1d9303fe433260a7b24db76da7035ace
description: Create a draft flow approval process with the specified criteria.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Flow Approval Process Action

Create a draft flow approval process with the specified criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## Special Access Rules

- Requires the Flow Approval Processes is enabled to use this action.
- To run this action requires the Manage Flow, Modify All Data, or Approval Designer permission.

In Flow Builder, add an Action element to your flow. In the New Action window, search for Create Flow Approval Process, and then select **Create Flow Approval Process**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191406e94">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191406e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e94 ">
              <strong class="uicontrol">Final Actions</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e97 ">
              <p style="margin-bottom:0;">Optional. A Boolean value that indicates whether to add elements to run final
                actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e94 ">
              <strong class="uicontrol">Flow Approval Process API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e97 ">
              <p style="margin-bottom:0;">Required. The unique API name for the flow approval process. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e94 ">
              <strong class="uicontrol">Flow Approval Process Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e97 ">Required. The label for the flow approval process.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e94 "><strong class="uicontrol">Recall Path</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e97 ">Optional. A Boolean value that indicates whether to add a path that's run if the flow
              approval process is recalled.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e94 "><strong class="uicontrol">Stage Count</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191406e97 ">Required. The number of stages to add to the flow approval process. Valid values are 1
              to 20.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Flow Approval Process Version ID** | The version ID of the flow approval process that was created. |

## Usage

This action is available in flow running API version 64.0 and later.

This action can’t be run from a record-triggered flow.

The maximum number of flow approval processes that can be created at a time is 10 flow approval processes.