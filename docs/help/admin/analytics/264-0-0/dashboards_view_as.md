---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2820c0ab09f6c494cd1a8d2d1f8b57da8c0cc7ac237056e10b2f1a93ec5baf
title: Configure Dashboard Data Visibility in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_view_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_view_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a337f085ede54924980e807446e58cb31453d93f1ce31a8924e1785452ae8a37
description: You can change the running user to control which data is visible to viewers.
products:
  - Cross Cloud
release: "264"
---
# Configure Dashboard Data Visibility in Lightning Experience

You can change the running user to control which data is visible to viewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27121e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">To create, edit, and delete dashboards created by you in a public folder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">Run Reports AND Create and Customize Dashboards AND Edit My Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">To edit and delete dashboards that you didn’t create in a public folder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">Manage Dashboards in Public Folders</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">To create, edit, and delete dynamic dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">Manage Dynamic Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">To specify a running user:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">View My Team's Dashboards OR View All Data</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27121e49 ">&nbsp;</td>
          </tr>
        </tbody>
      </table>

1. Edit a dashboard, and click ![the gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_settings_gear.png) to open the Properties menu.
2. Under View Dashboard As, select the running user. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d27121e92-option">Running User</th>
            <th style="vertical-align:bottom;text-align:left;" id="d27121e92-desc">Visibility</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d27121e92-option" id="d27121e99">Me</th>
            <td style="vertical-align:top;" headers="d27121e92-desc d27121e99">You’re the dashboard creator, and any viewer sees data in the dashboard according to
              your access to data.<p>For example, if you can see opportunities only in Canada, the
                dashboard viewer only sees data about opportunities in Canada.</p>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27121e92-option" id="d27121e106">Another person</th>
            <td style="vertical-align:top;" headers="d27121e92-desc d27121e106">The dashboard viewer sees data in the dashboard according to the data access level of
              the person that you specify. <p>For example, if you choose someone who can see opportunities
                from any country, the dashboard viewer sees data about opportunities from all
                countries.</p>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d27121e92-option" id="d27121e113">The dashboard viewer</th>
            <td style="vertical-align:top;" headers="d27121e92-desc d27121e113">The dashboard viewer sees data based on their own access to data. This type of
              dashboard is called a <dfn>dynamic dashboard</dfn> because it changes based on the viewer’s
              privileges.</td>
          </tr>
        </tbody></table>
3. To enable viewers with appropriate user permissions to choose who they view the dashboard as, select **Let dashboard viewers choose whom they view the dashboard as**. If the viewer has View My Team’s Dashboards permission, they can view the dashboard as themselves or as anyone beneath them in the role hierarchy. If the viewer has View All Data permission, they can view the dashboard as anyone.
4. Click **Save**, and from the Dashboard Builder, click **Save** again.

When a user opens your dashboard, they see data as the person that you specified.