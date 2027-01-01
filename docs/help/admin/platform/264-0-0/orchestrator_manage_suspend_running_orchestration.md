---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405d658e34973584c7ffb05ee5bd930f8172d6ae93e9e9969bf58417860fc077
title: Suspend an In-Progress Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_suspend_running_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_suspend_running_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d832edf21e60aa0b8ca50091be18819dc6474abd54d69f844f1f73260fc5eb5
description: Suspend an orchestration run to wait until you’re ready to continue. When you suspend a running orchestration, the current stage is also suspended. In-progress steps continue to run, but no new steps are started. If an in-progress step has output, it’s stored so it can be processed when the orchestration is resumed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Suspend an In-Progress Orchestration

Suspend an orchestration run to wait until you’re ready to continue. When you suspend a running orchestration, the current stage is also suspended. In-progress steps continue to run, but no new steps are started. If an in-progress step has output, it’s stored so it can be processed when the orchestration is resumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244741e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244741e61 ">To suspend a running orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244741e61 ">
              <ul>
                <li>Manage Orchestration Runs<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can suspend only an in-progress orchestration.

1. In the App Launcher, find and select **Orchestration Runs**.
2. On the Orchestration Runs page, from the dropdown for the in-progress orchestration, select **Suspend**.
3. Click **Suspend**.

When you’re ready, resume the orchestration run.

#### See Also

- [Resume a Suspended Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_resume_suspended_orchestration.htm&release=264.0.0&type=5 "Resume a suspended orchestration run to continue its processing. When a suspended orchestration run is resumed, the suspended stage is also resumed. When the orchestration run is resumed, it evaluates the status of in-progress steps and updates the step status where appropriate. Stored outputs from steps that were in progress when the orchestration run was suspended are processed.")