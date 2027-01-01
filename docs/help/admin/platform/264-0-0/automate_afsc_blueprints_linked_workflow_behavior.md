---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d1f6fc14ef3a3ad535dd338b35d418bd4fb6bbd825bc06558df9d56232be35
title: Linked Workflow Behavior and Access in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_linked_workflow_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_workflow_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d99efad8023098896460514ed4bc891d95a7227f8eb29c39976b21636438e750
description: After a workflow starts running from a blueprint, understand how linked workflows behave when you pause, end, delete, or update them.
products:
  - Cross Cloud
release: "264"
---
# Linked Workflow Behavior and Access in Regrello

After a workflow starts running from a blueprint, understand how linked workflows behave when you pause, end, delete, or update them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d13698e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d13698e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Pausing and Ending

 
| **Action** | **Result** |
| --- | --- |
| Pause parent | Regrello automatically pauses all child workflows. The system notifies the child workflow owner by email. If you update the workflow owner, the person who updated the owner also receives a notification. If the workflow doesn't have an owner, the default owner receives the notification. |
| Pause child | A problem indicator appears on the linked child workflow task in the parent. |
| Resume parent | Regrello resumes any child workflows that the system paused when you paused the parent. The system removes the problem indicator. |
| End child | A problem indicator appears on the linked child workflow task in the parent. workflow |
| End parent | Regrello stops all child workflows. The system notifies the child workflow owner by email. If you update the workflow owner, the person who updated the owner also receives a notification. If the workflow doesn't have an owner, the default owner receives the notification. |

## Deletion

 
| **Action** | **Result** |
| --- | --- |
| Parent workflow deleted | Regrello automatically unlinks the child workflow. The child's header shows that you deleted the parent. |
| Child workflow deleted | A problem indicator appears in the linked child workflow task in the parent workflow. |
| Child blueprint deleted before child workflow starts | The linked workflow task can't start and shows a **Blueprint no longer exists** warning. |

## Access

Access levels aren't inherited between parent and child blueprints and workflows. People with view or edit access levels to the parent don't automatically get access to the child. Grant access levels as needed and make sure that the access matches across parent and child blueprints and workflows.

To publish a parent blueprint with child blueprints, a user must have access rights to publish blueprints on the parent blueprint and the child blueprint.

To start a parent workflow with child workflows, a user must have access rights to start workflows from the parent blueprint and the child blueprint.

## Approvals

To add an approval step for a linked blueprint, set an approval task to start after the linked blueprint task. At run time, Regrello automatically adds the output fields from the child workflow to the approval. You can configure the **If Rejection Action** to restart the task containing the linked child workflow or restart the linked workflow task itself.

## Blueprint Versions

When you create a parent workflow, the system locks the version of the child blueprint. If you update the child blueprint in a new version, the existing parent workflows continue to use the version they started with.

When you create a new version of a child blueprint, Regrello notifies the workflow runner to check the parent blueprint for possible updates.

## Field Passing

When you update a child blueprint with new fields, you must update the parent blueprint to pass those fields. If you don’t update the parent blueprint, at run time, new parent workflows get stuck at the linked child workflow task until you add the missing information. The parent blueprint preview shows a Missing Information warning.

If the value of an input field changes in the parent, Regrello automatically passes the new value to the child workflow. When field values passed to a child workflow change after the child has started, the system records the change in the child workflow’s activity log and sends an email notification to the workflow runner.

If you delete a field on a parent workflow that maps to a required input field on the child workflow, the child workflow can’t start. When the child workflow is blocked from starting, a warning appears on the linked child workflow task. Add a new field on the parent that maps to the required input field for the child.

If someone deletes a child workflow before it returns an expected output field, a problem appears on the linked child task in the parent workflow with details about the error.