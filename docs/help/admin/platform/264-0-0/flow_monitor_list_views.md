---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba06f15e3cbf04bfc3e4985d73855587acd2d45ac24cb16bb9f9a2513cc928fd
title: Control Your Views of Flows, Paused Interviews, and Scheduled Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_monitor_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_monitor_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5af34d6622cf0721c0cf7b6dbd276d2ece0b4649592977f5e45a6f73fb18a1a
description: You have two options for viewing flows, paused flow interviews, and scheduled actions from processes. We recommend using the enhanced option that you get by default. But you can switch to the other option, for example, to use a custom list view that you haven’t recreated with the enhanced option.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Control Your Views of Flows, Paused Interviews, and Scheduled Actions

You have two options for viewing flows, paused flow interviews, and scheduled actions from processes. We recommend using the enhanced option that you get by default. But you can switch to the other option, for example, to use a custom list view that you haven’t recreated with the enhanced option.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d119714e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119714e59 ">To edit process automation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119714e59 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119714e59 ">To create, update, and delete flow list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119714e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can complete these steps in Salesforce Classic or Lightning Experience, but the changes affect only the pages and list views in Lightning Experience.

1. From Setup, enter Automation Settings in the Quick Find box, then select **Process Automation Settings**.
2. Select or deselect **In Lightning Experience, use the enhanced Flows page and separate Paused and Scheduled Automations page**.
    
    This setting affects where lists appear and what they contain.
    
      
    | When the setting is... | Selected | Deselected |
    | --- | --- | --- |
    | The Flows page in Setup... | Lists both standard and custom flows | Lists only custom flows |
    | The list of flows... | Can include the packages that flows are installed from | Never includes the packages that flows are installed from |
    | The list of paused flow interviews and scheduled actions from processes... | Appears on its own Paused Flow Interviews page in Setup | Appears as a related list on the Flows page in Setup |

#### See Also

- [Monitor Your Processes’ Pending Scheduled Actions](https://help.salesforce.com/s/articleView?id=platform.process_monitor_instance.htm&release=264.0.0&type=5 "You can check which of your processes are waiting to execute scheduled actions.")
- [Monitoring and Managing Paused and Failed Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.automate_ala_monitor.htm&release=264.0.0&type=5 "Easily track and manage all your failed and paused flow interviews in the Automation Lightning app. The Monitor tab shows all failed and paused flow interviews and why they failed or paused.")
- [Process Automation Settings](https://help.salesforce.com/s/articleView?id=platform.automation_about_settings.htm&release=264.0.0&type=5 "Salesforce provides various settings for platform automation to help customize and streamline business processes.")