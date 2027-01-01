---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96efd4113742ea19da650869b65e3bb8aa4db85c265c3614d4945303e6cba8f2
title: Manage Orchestration Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_orchestrations_manage_orchestration_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_orchestrations_manage_orchestration_runs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f34be23556abf1ca20847c240c0c471dcb05fea49fdda37e5a8f692071c1775
description: Cancel, debug, suspend, and resume orchestration runs from the Automation Lightning app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Orchestration Runs

Cancel, debug, suspend, and resume orchestration runs from the Automation Lightning app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This feature is supported in Government Cloud and Government Cloud Plus.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134623e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134623e65 ">To view the Orchestrations tab in the Automation app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134623e65 "><a name="automate_ala_orchestrations_manage_orchestration_runs__ul_mgn_spr_hcc"><!-- --></a>
              <ul id="automate_ala_orchestrations_manage_orchestration_runs__ul_mgn_spr_hcc">
                <li>View Orchestration in Automation app<p>OR</p>
                </li>

                <li>Orchestration Process Manager permission set</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134623e65 ">To cancel, debug, resume, or suspend an orchestration run </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134623e65 "><a name="automate_ala_orchestrations_manage_orchestration_runs__ul_zct_hpr_hcc"><!-- --></a>
              <ul id="automate_ala_orchestrations_manage_orchestration_runs__ul_zct_hpr_hcc">
                <li>Manage Orchestration Runs<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To make this app available to anyone with the permission to use it, the **Enable the Automation App** process automation setting must be selected.

The available management options depend on the status and age of the orchestration run.

- Cancel, debug, and pause an in-progress orchestration run.
- Debug an orchestration run that failed within the last 14 days.
- Cancel, debug, and resume a suspended orchestration run.
- Resume an orchestration run that failed within the past 14 days because of an error in an action called by a step.

1. To manage an orchestration run from the Runs tab of an Orchestration:
    1. In the Automation app, select the **Orchestrations** tab.
    2. Click a hyperlinked orchestration label.
        
        Details for the selected orchestration are displayed with a list of orchestration runs related to the selected orchestration.
    3. Select the desired action from the dropdown of the orchestration run to manage.
2. To manage an orchestration run from the Details tab of an Orchestration Run:
    1. In the Automation app, select the **Orchestrations** tab.
    2. Click a hyperlinked orchestration label.
        
        Details for the selected orchestration are displayed with a list of orchestration runs related to the selected orchestration.
    3. Click a hyperlinked orchestration run name.
        
        Buttons for available management actions appear on the Orchestration Runs title bar.
    4. Click the button for the desired action.