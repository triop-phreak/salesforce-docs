---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b766e7d160a16d1c4f1fed9e803f479eccc86914a5cf7e1c69197d104fd9a353
title: View Orchestration Runs Related to an Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_orchestrations_view_orchestration_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_orchestrations_view_orchestration_runs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0d51b8338668aba07ddd83a103d77c164060819a8c41d6e4e5cd019ea7b468c
description: View orchestration run records that are related to an orchestration. You can also view the orchestration stage run, orchestration step run, and orchestration run log records related to a selected orchestration run.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Orchestration Runs Related to an Orchestration

View orchestration run records that are related to an orchestration. You can also view the orchestration stage run, orchestration step run, and orchestration run log records related to a selected orchestration run.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100219e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100219e65 ">To view the Orchestrations tab in the Automation app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100219e65 ">View Orchestration in Automation App</td>

          </tr>
        </tbody>
      </table>

To make this app available to anyone with the permission to use it, the **Enable the Automation App** process automation setting must be selected.

To view orchestration runs associated with an orchestration, you must have an active orchestration that’s been run at least one time.

1. In the Automation app, select the **Orchestrations** tab.
2. Click a hyperlinked orchestration label.
    
    Details for the selected orchestration are displayed with a list of orchestration runs related to the selected orchestration.
3. Click a hyperlinked orchestration run name.
    
    Details for the selected orchestration run are displayed.
4. Click the **Related** tab.
    
    A list of orchestration stage runs, orchestration step runs, and orchestration run log entries related to the selected orchestration run are displayed.
5. To open the full list of any displayed items, click **View All** for that section.