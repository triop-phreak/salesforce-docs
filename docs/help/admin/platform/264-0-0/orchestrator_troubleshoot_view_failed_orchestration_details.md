---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9613fd707924221e6638318683f4a8d83b7cad51eddbc1d9f614c7d1d6243831
title: View Details for a Failed Orchestration Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_troubleshoot_view_failed_orchestration_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_view_failed_orchestration_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e78c1a4cc9b050ef9cec9fffd724cd4ac862a55bb557543f7a4c692fa6ee1e4
description: Troubleshoot a failed orchestration, and gain insights about why it failed. You can view failed orchestration run details within 14 days of it failing.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Details for a Failed Orchestration Run

Troubleshoot a failed orchestration, and gain insights about why it failed. You can view failed orchestration run details within 14 days of it failing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d302641e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d302641e61 ">To access the debug action for a running orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d302641e61 ">
              <ul>
                <li>Manage Orchestration Runs<p>OR</p>
                </li>

                <li>Manage Orchestration Runs and Work Items</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Sharing must be enabled for orchestration runs and flow interviews.

- The relevant orchestration run is shared with the user.
- The flow interview associated with the relevant orchestration run is shared with the user.

1. From Setup, in the Quick Find box, enter, and select **Orchestration Runs**.
2. On the Orchestration Runs page, from the dropdown for the failed orchestration run, select **Debug**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note
    
    If you started running an orchestration before upgrading to Spring ’22, stage and step instance IDs are shown as null in orchestration debug information. Evaluation flow output is also shown as null.