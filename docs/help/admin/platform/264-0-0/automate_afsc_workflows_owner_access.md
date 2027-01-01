---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff15789dab4fb3c8f50f71e095a4ae50d653c25a68f353a7c51f225f06404802
title: Understanding Workflow Access in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_workflows_owner_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflows_owner_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9dabe1e68421a46354b2ab889c2fa55aa43dd0f69ecc4093e7a2592c2b9942d
description: Understand the difference in workflow access between the user who creates a blueprint and the user designated as the workflow owner in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Understanding Workflow Access in Regrello

Understand the difference in workflow access between the user who creates a blueprint and the user designated as the workflow owner in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d37442e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d37442e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

The workflow owner has Edit access to workflows and can delete them. The workflow owner receives updates as tasks complete.

The blueprint creator has Comment access to workflows by default and can't edit or delete them unless the blueprint creator also has the Admin role.

Each user has exactly one workflow permission level: Edit, Comment, or View.

Workflow Access Levels for Blueprint Creators and Workflow Owners   
| Role | Access level | Can delete |
| --- | --- | --- |
| Blueprint Creator | Comment | No (unless Admin role) |
| Workflow Owner | Edit | Yes |