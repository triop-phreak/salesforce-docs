---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a33673ba22b77e2b1dcbd7af9ab5b8b06d0aca59006c2ff8a8721dcae14ff60
title: Use Experience Builder to Embed CRM Analytics Dashboards in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed_community_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed_community_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73d34dc702351ddfcf679c68d14a7a630a5bea43ef258aecb23ed95e9b8a90cd
description: Add analytics via the CRM Analytics Dashboard component available in Experience Builder–based templates.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use Experience Builder to Embed CRM Analytics Dashboards in Experience Cloud Sites

Add analytics via the CRM Analytics Dashboard component available in Experience Builder–based templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in: Enterprise, Performance, and Unlimited Editions. Also available in: Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197955e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">To create, customize, or activate a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">
              <p>Create and Set Up Experiences</p>
              <p style="margin-bottom:0;">AND is a member of
                the site they’re trying to update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">To modify CRM Analytics settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">Analytics Growth permission set license with Manage
              Analytics permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">To view, explore, and share embedded CRM Analytics
              dashboards for users with an Experience Cloud
              license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197955e58 ">Analytics for Communities permission set license
              with View Analytics on Communities pages
              permission</td>

          </tr>
        </tbody>
      </table>

To add CRM Analytics to your Experience Cloud site, follow the high-level steps in [Share CRM Analytics in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_app_communities.htm&release=264.0.0&type=5 "With CRM Analytics in Experience Cloud sites, external users can view apps shared with them via CRM Analytics dashboards embedded in their site. You can embed dashboards using Experience Builder or Visualforce pages."). When you’re ready to embed a dashboard, use the following procedure.

1. Select the **LWC CRM Analytics Dashboard** component in Experience Builder.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note You can still use the Aura CRM Analytics Dashboard component, but starting in Summer \`24, we recommend using the LWC component for seamless Lightning integration.
2. From the Dashboard dropdown list, select the dashboard to display. Dashboards appear in the list, and are visible in sites, when **Enable sharing with Communities** is selected in an app’s Share dialog.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note (For Developers) In the code, the dashboard name is represented with the dashboard ID. The `dashboardId` is the 18-character code beginning with 0FK that is found in the URL when viewing a dashboard.
3. Configure the attributes of the embedded CRM Analytics dashboard.
    
     
    | Attribute | Description |
    | --- | --- |
    | **Height** | Specify the height of the dashboard in pixels. The default is 300. |
    | **Filter** | Add selections or filters to apply to the dashboard when it appears on the page at runtime. You can filter dataset fields by variables or specified values. Specify filters by entering JSON strings in the Filter box. For example JSON strings, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5 "To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component."). |
    | **Show Share Icon** | Add the Share icon on the dashboard. When this option is selected, users can click the icon to open the Share dialog, where they can post to Chatter and download images and data. To show the Share icon, the minimum dashboard height is 612 pixels. The default is false. |
    | **Show Title** | Control the visibility of the dashboard title. When this option is selected, the dashboard’s title appears above the dashboard. The default is true. |
    | **Show Header** | Control the visibility of the dashboard header. When this option is selected, the dashboard is displayed with a header bar. The header bar includes the Open in CRM Analytics icon, the date and time that the dashboard’s data was updated, and the dashboard views menu. The header bar also appears if either Show Share Icon or Show Title is selected. |
    | **Open Links in New Windows** | (Aura Component only) Specify where links from the dashboard to other assets are opened. When this option is selected, links open in new windows. When this option isn’t selected, links open in the same window. The default is true. |
    | **Hide On Error** | (Aura Component only) Control whether users see a dashboard that has an error. When this option is selected, if the dashboard has an error, it doesn’t appear on the page. When this option isn’t selected, the dashboard appears but doesn’t show any data. An error can occur when a user doesn't have access to the dashboard or it has been deleted. The default is false. |

For information about working with Experience Builder, start with [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US).

To let users share a filtered view of an embedded dashboard, see [Share an Embedded Dashboard View](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_share_dashboard_view.htm&release=264.0.0&type=5 "Copy and share the link of an embedded CRM Analytics dashboard, including applied filters, the active dashboard page, and widget selections.").