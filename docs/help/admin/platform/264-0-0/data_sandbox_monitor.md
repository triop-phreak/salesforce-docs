---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709a2ba04b3997a23f02c69c459c0e4a4e259a58e4a7fcd42eceaa599df2c126
title: Monitor Your Sandbox’s Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9397df9203c133c7e42c3283b231edcad0f0be605aced68db05be3eef3f17442
description: From Setup, enter Sandboxes in the Quick Find box, then select Sandboxes. The list displays all your sandboxes. Select a sandbox to view details about its copy or refresh progress.
products:
  - Salesforce Platform
release: "264"
---
# Monitor Your Sandbox’s Progress

From Setup, enter Sandboxes in the Quick Find box, then select **Sandboxes**. The list displays all your sandboxes. Select a sandbox to view details about its copy or refresh progress.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11071e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e84 ">To view a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e84 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e84 ">To create, refresh, and delete a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e84 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
              sandbox types)</td>

          </tr>
        </tbody>
      </table>

While a sandbox copy or refresh is in progress, a visual progress bar shows three stages: In Queue, Data Copy, and Activation. You can select each stage individually to view additional progress details updated in real time as the copy proceeds.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Users can temporarily revert to the old UI in Dev Hub Settings. This override will remain available until the Winter ’27 release.

- For all stages, you can view when the sandbox started and ended that stage, when the internal system last updated progress information, and stage-specific guidance.
- During the Data Copy and Activation stages, you can view the amount of work required and work completed for that stage.
- After the sandbox completes, the sandbox detail view shows how much time before the next available refresh.

This example shows the information available during the Data Copy stage.

![The information available during the Data Copy stage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/deploy_sandboxes/images/data_sandbox_monitor.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note If your sandbox is suspended or stopped for more than 1 hour, contact Salesforce Customer Support.