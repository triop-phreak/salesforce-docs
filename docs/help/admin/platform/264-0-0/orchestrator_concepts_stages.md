---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3834849223414cccc1bf8fc396323b2de313eb5c2146883decf6a2abb7cb6699
title: Orchestration Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_concepts_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ab11fd29c30377cea6a37492c47efd66f4ad87fbf09d6b8539d1d4fb42d221e
description: A stage groups related steps, organizing them into a logical phase. Stages run sequentially, and only one stage in an orchestration can be in progress at a time. You configure the conditions that the stage requires before it’s completed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Orchestration Stages

A stage groups related steps, organizing them into a logical phase. Stages run sequentially, and only one stage in an orchestration can be in progress at a time. You configure the conditions that the stage requires before it’s completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

## General

An orchestration requires at least one stage. You can’t control when a stage starts because stages run sequentially. To control when a stage completes, select one of the exit conditions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Stage element in Flow Orchestration isn't related to the Stage resource in flows.

## Exit Condition

To control when a stage completes, select an exit condition.

 
| Stage Condition | Requires |
| --- | --- |
| **When all steps have been marked Completed, the stage is marked Completed** | — |
| **When the specified requirements are met, the stage is marked Completed** | Up to 10 requirements that determine whether the stage can be completed |
| **When the specified evaluation flow returns True, the stage is marked Completed** | The name of the evaluation flow that determines whether the stage can be completed |

## Automatic Output

At run time, an orchestration has access to a stage’s status after the stage starts. At design time, however, automatic output resources are always selectable, even before associated orchestration runs have access to the automatic output. So when you create an orchestration, reference automatic output resources only in elements that run after the stage starts.

## Fault Path

To define what happens if a stage or a step within a stage in an orchestration encounters an error, use a fault path. Each stage in an orchestration can have its own configured fault path, including stages that are in fault paths.

A fault path can contain decision elements and stage elements. The stage elements in a fault path can contain background and interactive steps.

Add elements to a stage’s fault path that provide an alternate way to complete remaining necessary steps in the attached stage.

When you add a fault path to your orchestration, it’s added with an End element. But the errored orchestration run doesn’t always end in the fault path. You can also connect one or more elements in the fault path to the next relevant element in the orchestration.

Orchestration runs have two valid statuses: Completed or Error.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

When a fault path handles an error and completes successfully, the orchestration run status is Completed. However, the step and stage that originally encountered the error remain in Error status.

 
| Conditions | Orchestration Run Status |
| --- | --- |
| A stage run with a configured fault path encounters an error. The configured fault path terminates in an end element, and it runs without an error. | Completed |
| A stage run with a configured fault path encounters an error. The configured fault path connects back to the main orchestration flow by using a Go To connector, and no further errors occur. | Completed |
| A stage run with a configured fault path encounters an error. The stage run in the configured fault path then encounters an error, and that stage run has no configured fault path. | Error |
| A stage run with no configured fault path encounters an error. | Error |

## Status

When an orchestration is running, it manages the status for each stage. Because stages run sequentially and have no entry conditions, they have a status only after they’re in progress. The orchestration run creates the corresponding orchestration stage run record after the stage is in progress.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57378e249">Stage run Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57378e252">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">In Progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">The stage was started.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">Completed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">
              <ul>
                <li>The stage was completed, and the orchestration was completed.</li>

                <li>The stage was completed, and the orchestration is in progress.</li>

                <li>The stage was completed, and the orchestration was canceled.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">Suspended</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">The stage was in-progress when the orchestration was manually
              suspended.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">Canceled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">The stage was in progress when the orchestration was canceled.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">Discontinued</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">The stage was in progress when the orchestration encountered an error.</td>

          </tr>
          <tr class="">
            <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e249 ">Error</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e252 ">
              <ul>
                <li>The stage encountered an error.</li>

                <li>A background step within the stage encountered an error.</li>

                <li>An autolaunched flow called by a background step within the stage encountered
                  an error.</li>

                <li>The stage was in progress when an interactive step within the stage
                  encountered an error.</li>

                <li>The stage was in progress when a screen flow associated with an interactive
                  step within the stage encountered an error.</li>

                <li>The stage was in progress when a MuleSoft step within the stage encountered an
                  error.</li>

                <li>The stage was in progress when a MuleSoft action associated with a MuleSoft
                  step within the stage encountered an error.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## History

In history, an orchestration stage has several possible milestones.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57378e375">Stage Milestone</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57378e378">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e375 ">Start Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e378 ">The stage started or was resumed when its parent orchestration run was
              resumed.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e375 ">End Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e378 ">
              <ul>
                <li>The stage was completed.</li>

                <li>The stage was in progress when its parent orchestration run was canceled.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e375 ">Suspend Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e378 ">The stage was in progress when its parent orchestration run was manually
              suspended.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e375 ">Discontinue Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e378 ">
              <ul>
                <li>The parent orchestration run encountered an error after the stage was
                  completed. </li>

                <li>The parent orchestration run encountered an error while the stage was in
                  progress.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e375 ">Fail Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57378e378 ">
              <ul>
                <li>The stage encountered an error.</li>

                <li>A background step within the stage encountered an error.</li>

                <li>An autolaunched flow called by a background step within the stage encountered
                  an error.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Flow Orchestration Stage Run Record Ownership

Starting in Winter ’23, the system sets the stage run record's Owner ID field to the automated process user's ID.

#### See Also

- [Evaluation Flows in Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_flows_evaluation_flows.htm&release=264.0.0&type=5 "When you need more than 3 requirements to control stage and step execution, use an evaluation flow. Select the Evaluation Flow tile in the New Flow window to create an evaluation flow.")