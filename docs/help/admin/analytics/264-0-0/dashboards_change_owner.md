---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4e33f3c010bf7f4d3e0110e462346a925235530ac2d1474c8f57ec12bc483a
title: Change Dashboard Owner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_change_owner.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_change_owner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97f6e5adcd57507dd59825ca9ebd23e5a5cd9205f85b1910866fed0cf1058999
description: Transfer dashboard ownership if responsibilities change or the current dashboard owner leaves your organization. The new owner has full control over the dashboard contents. You can change ownership of one or more dashboards at a time. You must have edit access to the folder that contains the dashboard. The new owner is granted edit access to the dashboard folder.
products:
  - Cross Cloud
release: "264"
---
# Change Dashboard Owner

Transfer dashboard ownership if responsibilities change or the current dashboard owner leaves your organization. The new owner has full control over the dashboard contents. You can change ownership of one or more dashboards at a time. You must have edit access to the folder that contains the dashboard. The new owner is granted edit access to the dashboard folder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d37817e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">To change the dashboard owner to anyone in your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">To change the dashboard owner from and to anyone who rolls up to you in your team’s
              Role Hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">View My Team's Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">To be assigned as the owner of a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37817e82 ">
              <p dir="ltr">Edit My Dashboards</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Create Customize Dashboards</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Manage Dashboards </p>
              <p dir="ltr">For dynamic dashboards, add:</p>
              <p dir="ltr">Manage Dynamic Dashboards</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">View My Team's Dashboards (for Dynamic Dashboards with Run As Selected User
                specified)</p>
            </td>

          </tr>
        </tbody>
      </table>

Change Ownership of a Single Dashboard

1. On the Analytics tab or the Dashboards tab, find the dashboard.
2. Select **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Change Owner**.
3. Select the new owner.
4. To send an email notification to the new owner, select **Send Email Notification**.
5. Click **Submit**.

Change Ownership of Multiple Dashboards

1. On the Analytics tab, click **Browse** and then **Dashboards**.
2. Select the dashboards.
3. In the Bulk Actions menu, select **Change Owner**.
4. Select the new owner.
5. To send an email notification to the new owner, select **Send Email Notification**.
6. Click **Submit**.