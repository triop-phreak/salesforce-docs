---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9816dcc5986edfcb8e2bd92bfa9f00cd85173aca6c4a6b3c57e4a8a445dc756e
title: Create Custom Report Types for Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_custom_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_custom_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 508c328ecb475de2e25df8e3c94fc3aa0cb18a5c826d0a3b9885dd90df193720
description: Use out-of-the-box report types to join agent work with the objects most commonly used with Omni-Channel. Make custom reports on such data as workload by case type, active time by channel type, and so on.
products:
  - Service Cloud
release: "264"
---
# Create Custom Report Types for Omni-Channel

Use out-of-the-box report types to join agent work with the objects most commonly used with Omni-Channel. Make custom reports on such data as workload by case type, active time by channel type, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177255e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177255e55 ">To set up Omni-Channel and manage apps.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177255e55 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Reports can connect the AgentWork object to these objects:

- Case
- MessagingSession
- Voice
- Lead
- WorkOrder

You can place these reports on Command Center for Service tabs

![Creating a new custom report type with Agent Work](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_agentwork_report_type_01.png)

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Create Custom Tabs for Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_create_custom_tabs.htm&release=264.0.0&type=5 "Take advantage of the power of Command Center for Service by creating bespoke tabs for supervisors. Embed your own apps, components, or metrics on an Command Center for Service tab and share your page on the App Exchange, or use the custom tab for your own needs.")