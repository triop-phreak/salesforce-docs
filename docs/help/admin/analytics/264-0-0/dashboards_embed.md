---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef7de1dce06482455abdb816e2ee18b7febcd78ba99b53c5d2797ae65ec04938
title: Embed Dashboards on the Home Tab and in Lightning Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d1aa439284ee1a1dff88e6123c783dd4854cc7dc1422224813a7c3d4328d54
description: Embed dashboards to surface insights right where people work.
products:
  - Cross Cloud
release: "264"
---
# Embed Dashboards on the Home Tab and in Lightning Apps

Embed dashboards to surface insights right where people work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32191e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32191e59 ">
              <p style="margin-bottom:0;">To embed dashboards on the Lightning Home tab and in Lightning apps:</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32191e59 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

For example, add the Sales Pipeline dashboard to the Home tab to give your sales team the information they need when they log in to Salesforce.

Embedded dashboards are fully interactive. Refresh them, apply filters, and click chart segments to drill into filtered reports.

Dashboards need space to display charts and tables. If an embedded dashboard is squished into too small a space, then a collapsed version displays instead of the full dashboard. The collapsed version links back to the full dashboard.

1. From Setup, enter App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **New**.
3. Choose where to embed the dashboard. (Record pages don’t support embedded dashboards.)
    
    - To embed a dashboard on an app page, select **App Page**.
    - To embed a dashboard on the Home tab, select **Home Page**.
    
    Click **Next**.
4. Give your app page or home tab layout a label. Then, click **Next**.
5. Choose a layout. Then, click **Done**.
6. Drag and drop the **Dashboard** component into place.
7. From the Dashboard dropdown list, choose a dashboard to embed.
8. Optionally, specify a maximum height and choose to show or hide the dashboard if an error prevents it from loading.
9. Click **Save**.
10. Click **Activate**.

#### See Also

- [Activate Lightning Experience Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)