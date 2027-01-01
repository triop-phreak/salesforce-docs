---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 353549eb750d7242808126df209c22ba1b73d0b852401f4d68ad3254f3c56765
title: Monitor Flow Performance with Flow Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_flow_logs_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_flow_logs_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4a34d478a0eaae44bdbccb7c31a28079881cffb0ea0b7f2e69098c8623f765a
description: Use the Flow Logs tab in the Automation Lightning app to set up Data 360 and configure flow logging. Then track performance metrics for your enabled flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Monitor Flow Performance with Flow Logs

Use the Flow Logs tab in the Automation Lightning app to set up Data 360 and configure flow logging. Then track performance metrics for your enabled flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d259015e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259015e67 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259015e67 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259015e67 ">To log flow data to Data Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259015e67 ">View All Data</td>

          </tr>
        </tbody>
      </table>

To access the Automation Lightning app, ensure that the process automation setting **Enable the Automation Lightning App** is selected.

## Learn More About Data 360 and Flow Logging

1. In the Automation Lightning app, select the **Flow Logs** tab.
2. To learn about Data 360 and Flow logging before you begin, expand Learn About Data 360 and view the resources.

## Set Up Data 360 and Enable Persistent Logging for Your Flows

Enable flow logging to monitor flow execution with detailed metrics, including completion time, status, and errors. Flow Logging can be turned on or off for individual flows, and all data is stored and persisted in Data 360. Flow logging lets you monitor flow execution, troubleshoot failures, and gain insights into flow performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Turning on flow logging consumes Data Cloud credits. See [Billing Impact of Data Cloud-Powered Features](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_billing_impact.htm&type=5&language=en_US) and [Data Cloud Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US).

1. In the Automation Lightning app, select the **Flow Logs** tab.
2. From the Enable Flow Logging section, click **Set Up Data 360**.
3. To enable flow logging after the Data 360 set up is complete, click **Setup Persistent Logging for this Org**.

## View Logged Flows

1. In the Automation Lightning app, select the **Flow Logs** tab.
2. To view all logged flows, see the Flows with Persistent Logging Enabled list.
    
    ![Flow Logs tab in the Automation Lightning app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automate_ala_flow_logs_tab.png)
3. To enable flow logging for a flow, see [Log Flow Data Persistently to Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_flow_data_cloud_logging.htm&release=264.0.0&type=5 "Log flow run metrics persistently to Data 360, ensuring reliable and scalable data management. Set up persistent logging for record-triggered, platform event-triggered, schedule-triggered flows, and autolaunched flows.").