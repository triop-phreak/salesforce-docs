---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f97532d6de9b99fb775f6ad1e7956836b62a7ae2b013893019d1a35a748e55b2
title: Dynamic Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_dynamic_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f63d2d56a6d6b5701021582f7f532b81bd06cc7f2958913f0102a0ce36d6bbe
description: To provide individualized views of data without configuring separate dashboards and folders, create a dynamic dashboard. A dynamic dashboard shows each user only the data that they have access to.
products:
  - Cross Cloud
release: "264"
---
# Dynamic Dashboards

To provide individualized views of data without configuring separate dashboards and folders, create a dynamic dashboard. A dynamic dashboard shows each user only the data that they have access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d55187e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55187e70 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55187e70 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

You can also add filters to a dynamic dashboard to tailor the data displayed. For example, to let a sales manager view their reps’ performance collectively as well as individually, create an organization-wide sales scorecard that contains sales rep and product filters. The sales manager can then also view sales by product to understand which products each rep is or isn’t selling.

Managers with View My Team’s Dashboards or View All Data permission can set an option to preview the dashboard from the point of view of users under them in the role hierarchy.

You can have up to 5 dynamic dashboards for Enterprise Edition, 10 for Unlimited and Performance Editions, and 3 for Developer Edition.

Keep these considerations in mind when creating a dynamic dashboard.

- You can’t save a dynamic dashboard in a private folder.
- You can’t schedule refreshes for dynamic dashboards. They must be refreshed manually.
- Deleted dashboards that are in the recycling bin count toward the dynamic dashboard limit. A dashboard must be permanently deleted to not count toward the limit.
- You can’t subscribe to a dynamic dashboard.

- **[Create a Dynamic Dashboard in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_lightning.htm&release=264.0.0&type=5)**  
    Provide users with individualized views of data by creating a dynamic dashboard.
- **[Create a Dynamic Dashboard in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_setting_up.htm&release=264.0.0&type=5)**  
    To provide individualized views of data, create a dynamic dashboard.

#### See Also

- [Filter a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_overview.htm&release=264.0.0&type=5 "Dashboard filters make it easy for users to apply different data perspectives to a single dashboard. Filtering rules apply to fields from the dashboard’s source reports. After filters are defined, a user viewing the dashboard can select a filter to visualize the data of most interest. The filtered view is remembered - the next time the user visits the dashboard, the same filtered view is shown.")
- [Build a Salesforce Classic Dashboard](https://help.salesforce.com/s/articleView?id=analytics.dashboards_create.htm&release=264.0.0&type=5 "Build a dashboard to provide a graphical view of the data in your reports.")
- [Create a Dynamic Dashboard in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_setting_up.htm&release=264.0.0&type=5 "To provide individualized views of data, create a dynamic dashboard.")