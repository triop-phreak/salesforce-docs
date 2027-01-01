---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e944536c63107ec7c191297c8e828baa11528b8c2dd935face951b0cf87fdcc
title: What You Can and Can't Do in Locked Workflows in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_lock_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_lock_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397dc8359fdbf7ea224787ee8d10c4e70d0c90206da987bf8ba4f778c9871b73
description: Understand which actions are permitted or restricted in locked workflows in Regrello.
products:
  - Cross Cloud
release: "264"
---
# What You Can and Can't Do in Locked Workflows in Regrello

Understand which actions are permitted or restricted in locked workflows in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d17573e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d17573e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

When a blueprint creator enables workflow locking, workflows created from that blueprint restrict certain editing actions to enforce process integrity.

These restrictions apply to workflow owners and editors. Admins are exempt from all restrictions.

A lock icon shows in the workflow header to indicate that the workflow is locked.

## Allowed and Restricted Actions

  
| **Action** | **Permitted?** | **Notes** |
| --- | --- | --- |
| Add new tasks or stages | Yes | Owners can add tasks and stages as needed during workflow execution. |
| Reassign tasks | Yes | Task assignees can delegate or reassign their tasks to others. |
| Add additional assignees or CC people to tasks | Yes | Owners can add more people to tasks without removing original assignees. |
| Complete standard tasks | Yes | Owners can complete standard tasks on behalf of assignees. |
| Modify blueprint-defined stages | No | Stages defined in the blueprint can't be edited or removed. |
| Modify blueprint-defined tasks | No | Tasks defined in the blueprint can't be edited or removed. |
| Modify blueprint-defined fields | No | Fields defined in the blueprint can't be edited or removed. |
| Modify blueprint-defined start conditions | No | Start conditions defined in the blueprint can't be changed. |
| Change task names | No | Task names defined in the blueprint are locked. |
| Change task due dates | No | Due dates defined in the blueprint are locked. |
| Remove task assignees | No | Original assignees defined in the blueprint can't be removed. |
| Modify approval criteria | No | Approval settings defined in the blueprint can't be changed. |
| Change approval task approvers | No | Approvers defined in the blueprint can't be changed. |
| Approve tasks (by workflow owner) | No | Owners can't approve tasks unless they're also an assignee or admin. |