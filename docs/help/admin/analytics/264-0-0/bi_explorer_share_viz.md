---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a6f7243e2766b6625c6ba3e4f2dc3373408773a38cab994cc4fd659a554a45
title: Share a Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_share_viz.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_share_viz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 980e3e40b2c8cf9e3b20e4da0f3c5db6e67369804a2ab4c64f9e672d7b6434b3
description: Share a visualization with your colleagues by posting to Chatter, getting its unique URL, downloading a screenshot of it, or downloading its filtered data. A Chatter post provides an image and a link to the asset—lens, dashboard, or app—in CRM Analytics. Colleagues with the link and access to the asset can drill down and explore the information that’s presented. To share without giving access to the asset, use the download options.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Share a Visualization

Share a visualization with your colleagues by posting to Chatter, getting its unique URL, downloading a screenshot of it, or downloading its filtered data. A Chatter post provides an image and a link to the asset—lens, dashboard, or app—in CRM Analytics. Colleagues with the link and access to the asset can drill down and explore the information that’s presented. To share without giving access to the asset, use the download options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100954e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100954e70 ">To view visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100954e70 ">Use CRM Analytics</td>

          </tr>
        </tbody>
      </table>

1. Click **Share**.
    
    ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_share_icon.png)
2. Click the tab for the sharing method that you want:
    1. **Post to Feed** posts to Chatter an image and the link to the lens, dashboard, or app. Select **User** or **Group** feed, enter the name, and then type your comment. You can also remove the image from your post by hovering over it and clicking the **x**. Note that posted images are public.
    2. **Get URL** provides a unique URL to the asset. Copy the link and then paste it wherever you want to share it.
    3. **Download** gives you options to share a visualization without giving access to it. You can download it as an image (`.png`) or as filtered data in Microsoft® Excel® (`.xls`) or comma-separated values (`.csv`) format.
3. If applicable, click **Give Access** to set the level of sharing access.
4. Click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note To share a visualization, you must give access to the app that contains it. Lenses, datasets, and dashboards within the default Shared App are accessible to all CRM Analytics users, unless administrators have restricted access. All other apps are private unless someone with Manager access to the app has shared it with a specific user, group, or role.