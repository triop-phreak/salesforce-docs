---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce28ea2ff0debe80396516fb07a224be724e7fded957022f3ba9085f4494cd49
title: Resume a Failed Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_resume_failed_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_resume_failed_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f7845b26c4efe33495cd80be2c6d1a2669ff7230cda6162a36a08f8365db5d9
description: When an orchestration run failed within the previous 14 days because of an error in an action called by a step, you can fix the error and resume the orchestration.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Resume a Failed Orchestration

When an orchestration run failed within the previous 14 days because of an error in an action called by a step, you can fix the error and resume the orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d337143e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337143e61 ">To suspend a running orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337143e61 ">
              <ul>
                <li>Manage Orchestration Runs<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For information about recoverable versus non-recoverable errors, see the Resuming a Failed Orchestration section of [Orchestration Run](https://help.salesforce.com/s/articleView?id=platform.orchestrator_orchestration_run.htm&release=264.0.0&type=5 "An orchestration run represents an instance of a running orchestration.").

You can resume a failed orchestration if it failed within the previous 14 days because of an error in an action called by a step.

Remember to fix the error in the called flow or action before resuming the failed orchestration run.

1. In the App Launcher, find and select **Orchestration Runs**.
2. On the Orchestration Runs page, from the dropdown for the orchestration with a status of Error, select **Resume**.
3. Click **Resume**.