---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74087e70ae2c2a5cb97a9634b569db79acc8d6ab8e27ab02b1dc66c5c15fa16
title: Stages in Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_concepts_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45e537387131ca88c87bb6b99d7ec6c342acf2f60231787d25e5b05dafedc9c5
description: A stage groups related steps, organizing them into a logical phase. Stages are executed sequentially, and only one stage in a flow approval process can be in progress at a time. You configure the conditions that must be met for the stage to be considered complete.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Stages in Flow Approval Processes

A stage groups related steps, organizing them into a logical phase. Stages are executed sequentially, and only one stage in a flow approval process can be in progress at a time. You configure the conditions that must be met for the stage to be considered complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## General

A flow approval process must contain at least 1 stage. If a flow approval process is configured to include a recall path, the Run Immediately path must contain at least 1 stage. You can’t control when a stage starts because stages run sequentially. To control when a stage completes, select one of the exit conditions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Stage element in Flow Approval Processes isn't related to the Stage resource in flows.

## Exit Condition

To control when a stage completes, select an exit condition.

 
| Stage Condition | Requires |
| --- | --- |
| **When all steps have been marked Completed, the stage is marked Completed** | — |
| **When the specified requirements are met, the stage is marked Completed** | Up to 10 requirements that determine whether the stage can be completed |
| **When the specified evaluation flow returns True, the stage is marked Completed** | The name of the evaluation flow that determines whether the stage can be completed |

## Fault Path

To define what happens if a stage or a step within a stage in a flow approval process encounters an error, use a fault path. Each stage in a flow approval process can have its own configured fault path, including stages that are in fault paths.

A fault path can contain decision elements and stage elements. The stage elements in a fault path can contain approval and background steps.

Add elements to a stage’s fault path that provide an alternate way to complete remaining necessary steps in the attached stage.

When you add a fault path to your flow approval process, it’s added with an end element. If the flow approval process has more stages or final actions after the stage that encountered the error, then connect the last element in the fault path to the next element in the flow approval process to execute.

The final status of the approval submission based on a flow approval process with fault paths configured for every stage can be approved or rejected.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d268116e165">conditions </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d268116e168">Approval Submission Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e165 ">A stage run with a configured fault path encounters an error before any
              approval work items are completed. The configured fault path terminates in an end
              element, and it runs without an error.</td>

            <td data-label="Approval Submission Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e168 ">Approved</td>

          </tr>
          <tr class="">
            <td data-label="conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e165 ">
              <p>A stage run with a configured fault path encounters an error. The configured
                fault path terminates in an end element, and it runs without an error. </p>
              <ul>
                <li>At least 1 approval work item was completed.</li>

                <li>All completed approval work items are approved.</li>

              </ul>
            </td>

            <td data-label="Approval Submission Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e168 ">Approved</td>

          </tr>
          <tr class="">
            <td data-label="conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e165 ">
              <p>A stage run with a configured fault path encounters an error. The configured
                fault path terminates in an end element, and it runs without an error. </p>
              <ul>
                <li>At least 1 approval work item was completed.</li>

                <li>Any completed work item is rejected.</li>

              </ul>
            </td>

            <td data-label="Approval Submission Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e168 ">Rejected</td>

          </tr>
          <tr class="">
            <td data-label="conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e165 ">A stage run with no configured fault path encounters an error.</td>

            <td data-label="Approval Submission Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e168 ">Error</td>

          </tr>
        </tbody>
      </table>

## Status

When a record is submitted for approval, an orchestration run is created for the flow approval process associated with the approval submission. The orchestration run associated with the approval submission manages the status for each stage. Because stages run sequentially and have no entry conditions, they have a status only after they’re in progress.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d268116e251">Stage run Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d268116e254">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e251 ">In Progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e254 ">The stage was started.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e251 ">Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e254 ">The stage met its exit conditions.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e251 ">Canceled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e254 ">The stage was in progress when the parent approval submission associated with
              the orchestration run was canceled.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e251 ">Discontinued</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e254 ">The stage was in progress when the orchestration run associated with the parent
              approval submission encountered an error.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e251 ">Error</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d268116e254 ">
              <ul>
                <li>The stage encountered an error.</li>

                <li>The stage was in progress when an approval step within the stage encountered
                  an error.</li>

                <li>The stage was in progress when a screen flow associated with an approval step
                  within the stage encountered an error.</li>

                <li>A background step within the stage encountered an error.</li>

                <li>An autolaunched flow called by a background step within the stage encountered
                  an error.</li>

                <li>An evaluation flow called by a stage or step encountered an error.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>