---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fbf27011786a0dbbed0e8da284f6affca87873dbc4a24c48f492387015fa09f
title: Log Flow Data Persistently to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_data_cloud_logging.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_data_cloud_logging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db52e20830506ff0aabe2d1e8d769f27783abd22a872e591b1152ddb56ee7d4
description: Log flow run metrics persistently to Data 360, ensuring reliable and scalable data management. Set up persistent logging for record-triggered, platform event-triggered, schedule-triggered flows, and autolaunched flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Log Flow Data Persistently to Data 360

Log flow run metrics persistently to Data 360, ensuring reliable and scalable data management. Set up persistent logging for record-triggered, platform event-triggered, schedule-triggered flows, and autolaunched flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="vertical-align:top;" id="d106975e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106975e62 ">To log flow data to <span>Data 360</span>: View All Data</td>


          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Turning on flow logging consumes Data 360 credits from the Batch Data Pipeline usage type. See [Billing Impact of Data 360-Powered Features](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_billing_impact.htm&type=5&language=en_US) and [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US).

1. Open your flow.
2. Click ![View properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/gear.png) then click **Show Advanced**.
3. Click **Set Up Persistent Logging for this Org**.
4. After setup, select **Enable persistent logging for this flow**.
5. Save your flow.
    
    Set up persistent logging for each new flow version and new flow.

To view the flow data, build standard Salesforce reports on flow performance using the FlowRun and FlowElementRun custom report types for deep insights. You can also use Data Explorer to view the Flow Run or Flow Run Element data model object (DMO).

- Subflow element executions are logged regardless of whether the referenced flow has persistent logging enabled.
- The flow and element execution times are calculated in milliseconds.

A flow run isn’t logged to Data 360 if:

- The flow is run using debug in Flow Builder.
- An Apex test or flow test runs the flow.

Multiple flow run records appear for a single flow execution due to asynchronous and scheduled paths creating separate flow interviews. For example, a flow with immediate, asynchronous, and scheduled paths generates three flow run records. Multiple flow element run records appear for a single flow execution with transaction boundaries, including wait elements that pause, resume, and complete, or asynchronous action elements.

#### See Also

- [_Knowledge Article:_ Data 360: Accessing & Setting Up an Org for the First Time](https://help.salesforce.com/s/articleView?id=000389708&type=1&language=en_US)
- [_Salesforce Help:_ Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&language=en_US)
- [_Salesforce Help:_ Create a Custom Report Type in the Enhanced Custom Report Type Builder](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&language=en_US)