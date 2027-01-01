---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d526656bd81d033affb373330591b603849293fa890f27b5a29310a61a6eda0
title: Share Service Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_wave_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d127a7080dc26bde92cfea01e03f74aac2691e9322b2fa1606c9bc3d1a6287d
description: Members of your team can only use Service Analytics if you share it with them.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Share Service Analytics

Members of your team can only use Service Analytics if you share it with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169284e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169284e25 ">To create and manage CRM Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169284e25 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169284e25 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169284e25 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

You need to create an app before you can share it. See [Create the Service Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_create.htm&release=264.0.0&type=5 "Follow these steps to create Service Analytics and start uncovering the value of your Salesforce data—fast.") You can only share it with users who have the following permissions enabled:

- Access Service Cloud Analytics Templates and Apps
- Use Analytics Templated Apps
- Access Sales Cloud Analytics Templates and Apps

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.