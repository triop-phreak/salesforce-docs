---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a78bc2720ee62c94c28ee3e4612d34a654530bb3850c44a4a59ec6d153647c
title: Orchestration Statuses and Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_orchestration_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_orchestration_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19c0d0d7934040b7db4023a96ce10cb554068db401904a4a872f9b2e11432115
description: Each part of an orchestration has a status assigned when an orchestration runs.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Orchestration Statuses and Milestones

Each part of an orchestration has a status assigned when an orchestration runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

## Orchestration Details

The orchestration details page gives the status of an orchestration that’s currently running.

## Orchestration Status

When an orchestration runs, it can be completed, it can be canceled, it can end due to an error with a flow, or it can remain in progress. Orchestration stages, steps, and work items statuses are situation-dependent.

**Statuses of Items in a Completed Orchestration**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Completed |
| Completed Stages | Completed |
| Completed Steps | Completed |
| Running Steps | Discontinued |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Completed |

**Statuses of Items in a Canceled Orchestration**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Canceled |
| Completed Stages | Completed |
| Running Stage | Canceled |
| Completed Steps | Completed |
| Running Steps in the Running Stage | Canceled |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Completed |

**Statuses of Items in an Orchestration Stopped by Orchestration Error**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Error |
| Running Stage | Discontinued |
| Running Steps | Discontinued |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Assigned |

**Statuses of Items in an Orchestration Stopped by Stage Error**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Error |
| Failed Stage | Error |
| Completed Stages | Completed |
| Completed Steps | Completed |
| Running Steps | Discontinued |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Completed |

**Statuses of Items in an Orchestration Stopped by Interactive Step Error**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Error |
| Completed Stages | Completed |
| Running Stage | Error |
| Failed Step | Error |
| Completed Steps | Completed |
| Running Steps | Discontinued |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Assigned |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note These statuses apply when the interactive step fails. When the screen flow associated with the interactive step fails, the status for running stage and failed step is In Progress and the status for not started work items is Assigned.

**Statuses of Items in an Orchestration Stopped by Background Step Error**

 
| Item | Status |
| --- | --- |
| Orchestration Run | Error |
| Completed Stages | Completed |
| Running Stage | Error |
| Failed Step | Error |
| Completed Steps | Completed |
| Running Steps | Discontinued |
| Not Started Steps | Not Started |
| Completed Work Items | Completed |
| Not Started Work Items | Completed |

## Orchestration Run Milestones

When an orchestration runs, it logs milestones to the orchestration history.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60966e706">Orchestration Run Milestone</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60966e709">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">Start Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">The orchestration run started or was manually resumed.</td>

          </tr>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">End Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">The orchestration run was completed.</td>

          </tr>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">Suspend Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">The orchestration run was manually suspended.</td>

          </tr>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">Cancel Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">The orchestration run was manually canceled.</td>

          </tr>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">Resume Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">The orchestration run was manually resumed.</td>

          </tr>
          <tr class="">
            <td data-label="Orchestration Run Milestone" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e706 ">Fail Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60966e709 ">
              <ul>
                <li>The orchestration run encountered an error.</li>

                <li>A stage within the orchestration run encountered an error.</li>

                <li>A step within the orchestration run encountered an error.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>