---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc9f46c441e145e68f4396cdbc72892bbc02f74dc85adbf9143e0f12f4fbe25
title: Customize Icons and Colors for Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_customize_reports_icons.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_customize_reports_icons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee757b1f83a52211296313c4bff2a0419646041c23f6d3bc0882684556311b7e
description: Give your reports contrast on the Gantt map by customizing their icons and colors. You can map any tabular report that has geolocation fields.
products:
  - Field Service
release: "264"
---
# Customize Icons and Colors for Reports

Give your reports contrast on the Gantt map by customizing their icons and colors. You can map any tabular report that has geolocation fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35989e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35989e69 ">To configure the Field Service managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35989e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35989e69 ">To customize icons and colors for reports: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35989e69 ">Custom permission set: FSL Admin Permissions</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Dispatcher Console UI** | **Map**. Under Report Styles, select a report.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can select a report only if it’s available in the Field Service Reports folder. See [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&language=en_US). Only reports with geolocation fields are shown.
3. Select a color and an icon for the report, then click **Add Report**.
    
    ![Choose icons and colors for mapping your reports.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_customize_reports.png)
4. Click **Save**.
5. From the App Launcher, find and open the **Field Service** app. To open the Classic Dispatch Console, click the **Field Service** tab.
6. Click **Map** | **Map Layers** | **Reports**.
7. Select a report and click **Add Layer**.
    
    ![View your reports on the map using customized colors and icons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_customize_reports_map.png)

If you decide not to use customized icons and colors for your reports, they are mapped using the default style for that object type.