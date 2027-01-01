---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13eda13267cb2165a970780577f0a3e89b6978ad2432b1e2d99583f155a2d4e1
title: Create an Input Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_input_widgets_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_input_widgets_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 323f762683ac6368ddb378ec14963ddfbb5476b0649db8c1219feb5c3c85e510
description: Speculative analysis starts by adding an input widget to the dashboard that captures numeric values to interact with other dashboard widgets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create an Input Widget

Speculative analysis starts by adding an input widget to the dashboard that captures numeric values to interact with other dashboard widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165416e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165416e36 ">To create a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165416e36 ">Create and Edit Analytics Dashboards</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The input widget isn’t supported on mobile devices. An error message is displayed on the input widget when a dashboard containing the widget is viewed.

1. Add an input widget to your dashboard.
    
    ![Adding an input widget to the dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_input_widgets_create.png)
2. In widget properties, use the **Title** field to add a label to the widget.
3. In Input Values, specify how to capture numeric values.
    
     
    | Input Type | Definition |
    | --- | --- |
    | Slider | Submit values using a slider handle and track. |
    | Freeform Input | Type in values manually. |
4. Choose whether to display a percent or currency.
5. Add these settings.
    
     
    | Input Widget Setting | Definition |
    | --- | --- |
    | Minimum | Starting value of the input range. The default is 1. |
    | Maximum | Ending value of the input range. The default is 1. |
    | Start Value | Initial value when the input widget opens on a dashboard. The default is 1. |
    | Increments | The value by which the input widget changes. This setting appears only for Slider input types. The default is 1. |
    
    ![Input widget and widget properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_input_widgets_create_2.png)

For slider input types, use the slider or click the pencil to add a value that’s within the input range.

![Slider input widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_input_widgets_create_4.png)

For freeform input types, type in a value that’s within the input range.

![Freeform input widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_input_widgets_create_3.png)