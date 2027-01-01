---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c9f65d5152ed86dd0e7b9b5c3b4b59647ab96ad9c06a58fb50b146b1bd0125
title: Control Orchestration Work Item Email Notifications for Queue Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_control_emails_sent_by_interactive_steps_assigned_to_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_control_emails_sent_by_interactive_steps_assigned_to_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f827e647b571a7786205a07d3081af2f45fad09b88695c18dfc5bf6652ecea
description: Control who is sent orchestration work item email notifications when an interactive step is assigned to a queue.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Control Orchestration Work Item Email Notifications for Queue Members

Control who is sent orchestration work item email notifications when an interactive step is assigned to a queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48124e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48124e63 "> To edit process automation settings: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48124e63 "> Customize Application </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Send orchestration work item queue emails only to queue members setting has no effect if role hierarchy isn’t enabled. It also has no effect if the Stop Sending Orchestration Work Item Email Notifications setting is enabled.

1. From Setup, in the Quick Find box, search for and select **Process Automation Settings**.
2. To limit orchestration work item email notifications to only queue members, select **Send orchestration work item queue emails only to queue members**.
3. To send orchestration work item email notifications to queue members and individuals above the queue members in the role hierarchy, deselect **Send orchestration work item queue emails only to queue members**.