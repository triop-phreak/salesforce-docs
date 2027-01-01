---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3600dc145ebbe212a684c58733046f119f7aeb3c5145894e19615ef11573572
title: Review Detailed Metric Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91d121fa2363069c86f7c137e6e34bd5129f63e8ca6a71ea7980d16c01e4381e
description: The metric detail page provides graphical and record-level views of changes, totals, and trends. Use this page for audits, deploying or updating policies, and monitoring usage patterns.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Review Detailed Metric Data

The metric detail page provides graphical and record-level views of changes, totals, and trends. Use this page for audits, deploying or updating policies, and monitoring usage patterns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59797e73">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59797e73 ">To view Security Center pages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59797e73 ">View Security Center Pages</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Detail pages include these graphical elements.

![Security Cente detail page showing daily change and trend over time graphs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/detail_view_changes.png)

- The trend graph offers an easy overview of the total metric count (1).
- The daily change graph isolates the changes made to a metric on a specific day (2).

![Security Center detail page showing all metric data broken down by tenant, with a detail record list view below.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_sc_detail_all_data.png)

The All Data view shows metric data by tenant (3). Detail pages also include a date range picker and detail record table (4). The detail record table is sortable, helping you organize by date, user, or the context around a particular change. You can also add custom filters to find data for specific tenants and users.

To download your data, click the Download icon (5).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example Suppose you open the preceding detail view and see a jump in the number of users assigned the Customize Application permission. Because this permission is powerful, it’s worth looking into. From the Changes By Date fields, select the days of the increase, and review the detail table. You can also click **All Data** to review how many users have the permission in each connected tenant. Several changes were made to permission sets on December 15, and some individuals were assigned the permission by the system admin. Use this data to inform your analysis of your security policies and practices. In this case, talk with the admin for the applicable tenants for a better understanding of how they apply your data access policies.

## Detail View Considerations

Keep these considerations in mind as you review detail data.

- Even though Security Center initiates its update daily, authentication metrics are recorded only for the previous day. For example, if an update starts at 8 AM GMT on April 23, it captures authentication metrics for April 22.
- On the Changes view, the detail table is visible for dates that record a change.
- The date displayed when you hover over a point in the All Data and Changes charts indicates the day Security Center picked up the change. This date is typically a maximum of 1 day after the change occurs. The date shown in the table below the chart reflects the day that the change actually occurred.
- You can create custom alerts to immediately learn about changes made to security settings. For more information, see [Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&type=5&language=en_US).
- Disconnecting or connecting tenants during the update period can cause partial data to load.
- Disruptions in the connection between Security Center and a tenant can lead to partial, incomplete, or missing detail record tables. If the Changes graph shows a change and you don’t see a detail table, the app had a connection disruption during the update process. Graphs and detail record tables update during the next app update.

#### See Also

- [Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&release=264.0.0&type=5 "Create custom alerts to immediately learn about changes made to security settings that you care about. Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want so that you can stay informed of your tenant’s security posture.")
- [Use Cases for Alerts](https://help.salesforce.com/s/articleView?id=xcloud.security_center_alerts_use_cases.htm&release=264.0.0&type=5 "This page contains examples of custom alerts that you can create to monitor your tenant’s security.")