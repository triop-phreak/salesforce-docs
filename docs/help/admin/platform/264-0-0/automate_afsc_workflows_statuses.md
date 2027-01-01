---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0196007a03b322c92e75c74f97c7afc405aba2b06d2c1579417081c769ae421
title: Workflow Statuses in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_workflows_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c73242708ad7477d1963dea7396c9200a57ac7aed2e0bd2f1b131b73782d56ef
description: Understand workflow status values for stages and their color indicators in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Workflow Statuses in Regrello

Understand workflow status values for stages and their color indicators in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d3069e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d3069e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

The Home page uses color-coded statuses for each stage in a workflow so you can quickly see progress across your workflows.

  
| Status | Color | Description |
| --- | --- | --- |
| Not started | Gray | The workflow exists but no tasks have started yet. |
| On-track | Green | The workflow is progressing as expected and currently has no deadline risk. |
| Completed | Blue | All the required work is done and the workflow finished successfully. |
| Overdue | Yellow | One or more required tasks are past due, so the workflow is behind schedule. When a task first becomes overdue, Regrello sends the assignee a one-time alert. |
| Problem | Red | A user reported a problem or an error is blocking the workflow and needs your attention before work can proceed. |
| Paused | Light gray | A user temporarily stopped the workflow and can resume it later. |
| Ended | Light gray | A user intentionally ended the workflow before normal completion. |

#### See Also

- [Tracking Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tracking_workflows.htm&release=264.0.0&type=5 "Track workflow status, task progress, due dates, and ownership so you can keep work on schedule in Regrello.")
- [Pause, Resume, or End a Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_pausing_ending_workflow.htm&release=264.0.0&type=5 "Pause a workflow to temporarily stop the workflow from running. Then, resume the paused workflow when you’re ready for it to start running again. Or end a workflow to stop it permanently.")