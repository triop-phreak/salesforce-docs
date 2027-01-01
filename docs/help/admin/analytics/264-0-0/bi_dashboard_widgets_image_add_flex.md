---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c76da59936672ee7f1f521228f5095c1329b76696f4217acb6f037390465e741
title: Add an Image Widget to Display Graphics in the Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_image_add_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_image_add_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a90c58078ef428d2343f4469118ee1259c2a8cad325a8cc445881f4b0393c896
description: You can include company logos to brand the CRM Analytics dashboard, icons to categorize results, or graphics to animate the dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add an Image Widget to Display Graphics in the Dashboard

You can include company logos to brand the CRM Analytics dashboard, icons to categorize results, or graphics to animate the dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79786e29">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79786e29 ">To add images to CRM Analytics dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79786e29 ">Create CRM Analytics Applications</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79786e29 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79786e29 ">Create and Edit CRM Analytics Dashboards</td>
          </tr>
        </tbody>
      </table>

To upload image files to CRM Analytics, Chatter must be enabled in the org.

You can also add images as backgrounds for container widgets and layouts. CRM Analytics in a web browser supports .svg, .png. jpeg, .jpg, .gif, .bmp. The CRM Analytics mobile app supports all these file types, except .svg.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip To overlay one image on top of another, place an image widget inside a container widget. To display a background image for the entire dashboard, add a background image in the layout properties. Click ![Show Layout Properties button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_gear_showLayoutProperties.png) in the upper left corner to show the layout properties.

1. Drag the image widget to the dashboard canvas.
2. Click **Image** inside the image widget.
    
    ![You can select an image from the Gallery tab or upload a new one in the Upload tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_image_select.png)
3. To upload a new image, click **Browse Files**. Or, select an uploaded image from the Gallery tab.
    
    CRM Analytics uploads images to the gallery for the app displayed at the top-left corner of the screen. Each image file must be no more than 2 GB.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note When moving a dashboard with images to another app with different users and permissions, the images must be uploaded to the new app.
4. To change the widget properties, select the widget.
    
    The Widget panel groups the widget properties into sections. So that you don’t accidentally overlook any properties, expand any collapsed sections.
    
    ![Dashboard with an image widget. The widget properties show in the panel on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_widget_image_in_dashboard.png)
5. To preview your changes to the dashboard, click the Preview button.
6. Save the dashboard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If the Image widget doesn’t render images, verify that third-party cookies in your browser are enabled.

#### See Also

- [Widget Properties for Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_properties_flex.htm&release=264.0.0&type=5 "Widget properties define how widgets appear in the Analytics dashboard. For example, you can apply labels, backgrounds, and borders. To make widgets look consistent, you can set up default widget properties in the layout and then assign them to each widget. Widget properties vary based on the widget type and the designer used to create them. The properties listed here apply only to widgets created in the dashboard designer.")