---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fde63a8346343310d7a1be34f1d54ce1a43dcf8f31f77b09762657bffa5185d7
title: Add Tableau Next to a Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_tua_mobile_app_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_tua_mobile_app_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a632506b880d02c7d51de4e2c527cf4d8f19759efed4fb6848e3577a1547e986
description: Customize your mobile app’s navigation bar with Tableau Next.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Add Tableau Next to a Salesforce Mobile App

Customize your mobile app’s navigation bar with Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:middle;" id="d8661e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8661e56 ">To enable Tableau Next Mobile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8661e56 ">Tableau Next Admin permission set</td>

          </tr>
        </tbody>
      </table>

Add ‌Tableau Next to a Mobile App

1. In the Quick Find box, enter App Manager.
2. Locate the App Name you want to update with the Tableau Next tab. Its App Type must be Lightning.
3. Click on the action menu and click **Edit**.
4. From the Lightning App Builder, click **Navigation Items**.
5. Select **Tableau Next Hub** then click the right arrow to add it to the app.
6. Use the arrows to position Tableau Next Hub to a top four position.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Don’t ignore this step. This ensures that Tableau Next Hub appears in the horizontal menu at ‌the bottom of the app. Another option within a mobile app is to click **Menu** then **Edit** to update tab ordering.
7. Click **Save**.
8. Verify Tableau Next appears in the Salesforce Mobile App
    
    1. Log in to your Salesforce mobile app.
    2. From the App Launcher, navigate to the specific Salesforce app you configured to include Tableau Next Hub.
    3. Metrics that users are added to as followers appear on the overview page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note Following metrics is done on the full desktop site.

#### See Also

- [About Following Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_follow_about.htm&language=en_US)