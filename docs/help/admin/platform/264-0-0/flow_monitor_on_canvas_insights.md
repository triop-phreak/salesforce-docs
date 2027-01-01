---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db041a6d45c87ef568d17caa6a2c2e39b91ebdf0e4124cd51948c9234002ecdb
title: View Embedded Element Analytics and Detailed Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_monitor_on_canvas_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_monitor_on_canvas_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c433b4e7aae88fc19cdebd3e74c15f6751bb9134752e54b62b0b34bb795dc0
description: For active and previously run automation event-triggered, activation-triggered, and segment flows, element run data appears on the flow canvas. Access more detailed performance metrics on the element's Analytics tab, including engagement metrics for messaging flow elements across Email, SMS, WhatsApp, and RCS.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Embedded Element Analytics and Detailed Insights

For active and previously run automation event-triggered, activation-triggered, and segment flows, element run data appears on the flow canvas. Access more detailed performance metrics on the element's Analytics tab, including engagement metrics for messaging flow elements across Email, SMS, WhatsApp, and RCS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is only available in Marketing. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

## Before You Begin

Before viewing embedded element analytics and detailed insights, make sure you have the required permissions and setup:

- To view analytics for messaging engagement elements (such as Send Email Message, Send SMS Message, Send RCS Message actions), you need the Tableau Next Included App Business User permission set.
- You also need general reports access, which requires the permissions: Allow access to viewing reports in Data Cloud Reporting, Run Reports, View Reports in Public Folders.
- To view engagement analytics, you need to have installed Marketing Performance, including the optional Flow Performance prerequisite. To view RCS analytics, you must install the latest version of the Marketing Performance Intelligence app. See [Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg_admin_marketing_performance.htm&language=en_US).
- To view element metric analytics, you need to have installed Flow Performance. See [Set Up Flow Performance](https://help.salesforce.com/s/articleView?id=mktg_admin_flow_performance.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note Using the Open Details feature in Flow Performance consumes Data Cloud credits, which can increase your bill. Learn more about [the billing impact of Data Cloud-powered features](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_billing_impact.htm&language=en_US).
- After Winter '26, to access detailed performance analytics, an administrator needs to uninstall and reinstall Marketing Performance.
- Embedded analytics and detailed insights aren't available for flow runs that completed before Winter '25.

## How to View Analytics

View element analytics directly in an element's configuration panel and access detailed performance insights.

![Flow builder canvas showing element analytics open in the side panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_monitor_on_canvas_insights_image_258_update.png)

- To see an element's analytics, click the element (1). On the Analytics tab (2), you can see how many times an element was run, how many times it succeeded, how many times it errored, and its average duration. For messaging flow elements, view channel engagement metrics, including Sends, Delivery Rate, Opt-Out Rate, Reads, Failed Deliveries, Response Rate, and Click-Through Rate.
- To filter metrics by date range, click the **Edit Date Range** icon next to the date range display on the canvas. Select a preset range—such as Last 7 Days or Last 30 Days—or select **Custom** to set specific start and end dates, then click **Apply**. The start date must be on or after the flow's activation date.
- To view more detailed insights on your flow data, in an element's Analytics tab, click **Open Details**. This opens the element record page to its own Analytics tab. Run data on the element record page can take longer to update than data shown on the Analytics tab.
- To make changes to a flow, click **Edit as New Version** (3), or **Save As New Flow** in the dropdown menu. You can't edit a flow that has run or is scheduled to run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Active and previously run flows open in read-only mode and display analytics and insights for each flow element.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note For message elements, a successful run means the flow ran the element successfully. A successful run doesn't confirm that the message was sent.

#### See Also

- [_Salesforce Help_: Tableau Next Dashboards](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_tableau_next_dashboards.htm&language=en_US)