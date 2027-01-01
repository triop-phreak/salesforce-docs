---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be638607fe0df939eba078e851a31806db4dc0e1868f4d2b7e72c238b8b5facc
title: Delete a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a3cb951393de58b53496e9edf315c293113eb44c371dc28b6ee8f199542b3f4
description: It’s a good idea to delete dashboards that you no longer need.
products:
  - Cross Cloud
release: "264"
---
# Delete a Dashboard

It’s a good idea to delete dashboards that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d47042e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47042e82 ">To delete dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47042e82 ">
              <p>Run Reports AND Create and Customize Dashboards (If the dashboard is in a private
                folder.)</p>
              <p style="margin-bottom:0;">Edit My Dashboards (If the dashboard is in a shared folder.)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47042e82 ">To delete dashboards created by another user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47042e82 ">Manage Dashboards in Public Folders</td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, widgets are called components.

Deleting a dashboard also deletes the widgets within it. However, the custom reports that the widgets use aren’t deleted.

Deleted dashboards are moved to the Recycle Bin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Deleted dashboards that are in the Recycle Bin count toward the five dynamic dashboard limit. They must be permanently deleted from the Recycle Bin to not count toward the limit.

To delete a dashboard in Lightning Experience:

- On the Analytics tab or the Dashboards tab, find the dashboard you want to delete and select **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Delete**.
- Open the dashboard you want to delete and select **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Delete**.

To delete a dashboard in Salesforce Classic:

1. Click the Dashboards tab.
2. Click **Go To Dashboards List**.
3. Choose the folder where the dashboard is stored.
4. Click **Del** next to the name of the dashboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note In Lightning Experience, if you restore a deleted dashboard from the recycle bin, it’s converted to a Salesforce Classic dashboard. The grid is reset to the default Salesforce Classic layout.