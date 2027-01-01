---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6d1247f0c88aa788e8a4482afddc1ee3e4c0211127c7fb452066eda64d4f610
title: Add a Workflow Stage Transition (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_workflow_state_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_workflow_state_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f5ff1ff7043445a3ff189be52b0ded107a05e639232158729b31b6ddde024cd
description: A business object can have various stages. Workflow stages change when a business object changes stage. You can restrict a user from changing the stage of a business object.
products:
  - Consumer Goods
release: "264"
---
# Add a Workflow Stage Transition (Enhanced Model)

A business object can have various stages. Workflow stages change when a business object changes stage. You can restrict a user from changing the stage of a business object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104458e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104458e64 ">To create workflow state transition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104458e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

For example, a new daily report is in the Initial stage. When a user enters the time and submits the daily report, the report is in the Released state. The supervisor then either accepts or rejects the report. If the supervisor rejects the daily report, then the user can modify and resend the report for approval.

1. From App Launcher, find and select **Workflows**.
2. Select a workflow.
3. In the Workflow State Transitions related list, click **New**.
4. Enter a name.
5. Select the report's current status from the From Status dropdown.
6. Select the status to move the report to from the To Status dropdown.
7. If the transition happens from the initial stage, select **From Initial Stage**.
8. Select an event.
9. Save your changes.