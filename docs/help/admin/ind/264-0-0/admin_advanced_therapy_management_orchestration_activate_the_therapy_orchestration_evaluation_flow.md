---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64b7b37d11022fad856b041ece3bfa98c855cfd7fb15d8b21d8b9806c29ee189
title: Override the Therapy Orchestration Evaluation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_activate_the_therapy_orchestration_evaluation_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_activate_the_therapy_orchestration_evaluation_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a4c5b41069ddaf3c3ec6a52194f8d289b1d17e7fe8997d4691c50d20c1ad558
description: The evaluation flow checks whether all the tasks in a step are complete. Based on the result of the evaluation flow, the orchestration flow determines whether to move on to the next step in the orchestration. But the evaluation flow only checks for tasks owned by the current user. To run the evaluation flow in the context of the system rather than in the context of a user, you must clone and override the original evaluation flow.
products:
  - Life Sciences
release: "264"
---
# Override the Therapy Orchestration Evaluation Flow

The evaluation flow checks whether all the tasks in a step are complete. Based on the result of the evaluation flow, the orchestration flow determines whether to move on to the next step in the orchestration. But the evaluation flow only checks for tasks owned by the current user. To run the evaluation flow in the context of the system rather than in the context of a user, you must clone and override the original evaluation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102384e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102384e66 ">To use Therapy Orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102384e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102384e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102384e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You must override the original evaluation flow before you run the orchestration flow for the first time. Even if you customize the orchestration flow, but use the original evaluation flow with it, you must override it.

1. From Setup, find and select **Flows**.
2. Select **Evaluate Step and Task Completion Status**.
3. In Flow Builder, click **Save As**.
4. In the Save as flow override window, make the following changes.
    1. Enter a name for your new flow. The API name is auto-populated.
    2. Click **Show Advanced**.
    3. In the How to Run the Flow field, select **System Context Without Sharing —Access All Data**.
    4. Click **Save**.
    5. Click **Activate**.