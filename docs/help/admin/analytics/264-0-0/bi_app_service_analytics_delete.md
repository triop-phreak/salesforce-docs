---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 373b414af7c08946ebe7f9e2c95ab01e13b8072bb459c1bc5c31f1b9046d3d74
title: Delete Service Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef6c82952518d9c0bdff7bb02ea701cf1b134bf8f50d0299994fb8e9139520de
description: Delete apps to start app creation all over or to get rid of apps you no longer use.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Delete Service Analytics

Delete apps to start app creation all over or to get rid of apps you no longer use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130080e25">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130080e25 ">To create and manage CRM Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130080e25 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130080e25 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130080e25 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important If you delete your app, CRM Analytics doesn’t retain the wizard answers you selected for that version of the app. You have to start the creation process over. If you wish to reuse settings from the app, keep it until you’ve recreated the app and then delete it.

1. Navigate to CRM Analytics Studio and open the app. Make sure you’re viewing the app’s landing page and that you can see the app name at upper left, with a list of dashboards in the center panel.
2. Click the triangle in the upper left corner and select **Delete**.
    
    ![Analytics delete app button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_delete.png)
3. In the next screen, Service Analytics asks you to confirm that you want to delete your app. If you are, click the **Delete XX Asset(s)** button.
4. CRM Analytics deletes your app.