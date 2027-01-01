---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c652592725d06a993c3d9434cd91e4ccf67b0de54925e7aae94285d86bb506f2
title: Resume a Suspended Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_resume_suspended_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_resume_suspended_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e6a25b0308451f22362dcf4bbaf66b9ddd61dc09f0228dbd9e5f41f1b02e703
description: Resume a suspended orchestration run to continue its processing. When a suspended orchestration run is resumed, the suspended stage is also resumed. When the orchestration run is resumed, it evaluates the status of in-progress steps and updates the step status where appropriate. Stored outputs from steps that were in progress when the orchestration run was suspended are processed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Resume a Suspended Orchestration

Resume a suspended orchestration run to continue its processing. When a suspended orchestration run is resumed, the suspended stage is also resumed. When the orchestration run is resumed, it evaluates the status of in-progress steps and updates the step status where appropriate. Stored outputs from steps that were in progress when the orchestration run was suspended are processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193684e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193684e61 ">To suspend a running orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193684e61 ">
              <ul>
                <li>Manage Orchestration Runs<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can resume a suspended orchestration or an orchestration that failed within the previous 14 days because of an error in an action or flow called by a step.

1. In the App Launcher, find and select **Orchestration Runs**.
2. On the Orchestration Runs page, from the dropdown for the suspended orchestration, select **Resume**.
3. Click **Resume**.