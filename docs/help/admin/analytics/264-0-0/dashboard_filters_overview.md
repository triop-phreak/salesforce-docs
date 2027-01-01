---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874fd786eab9a5ee4621d04c4546ba32b51005be041ff5ce097d0cfac9a1c948
title: Filter a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboard_filters_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b247cf5d76904776f37123a547c2cb2574eec50da39bd4546c31adffa826432
description: Dashboard filters make it easy for users to apply different data perspectives to a single dashboard. Filtering rules apply to fields from the dashboard’s source reports. After filters are defined, a user viewing the dashboard can select a filter to visualize the data of most interest. The filtered view is remembered - the next time the user visits the dashboard, the same filtered view is shown.
products:
  - Cross Cloud
release: "264"
---
# Filter a Dashboard

Dashboard filters make it easy for users to apply different data perspectives to a single dashboard. Filtering rules apply to fields from the dashboard’s source reports. After filters are defined, a user viewing the dashboard can select a filter to visualize the data of most interest. The filtered view is remembered - the next time the user visits the dashboard, the same filtered view is shown.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, filters for a Global Sales Overview dashboard can allow users to visualize results for individual sales regions. Or a Cases Overview dashboard filter can allow users to visualize only the data for escalated cases.

Each filter has a name, a filter operator, and up to 50 values. You can filter on text, numeric, date, and datetime fields and on picklists, lookups, and checkboxes.

When you change filters on a dashboard, the dashboard shows previously cached data, if it exists. If no data exists, the dashboard fetches the latest. Either way, the dashboard’s Last Refreshed date shows you the timestamp for the data you’re viewing. To get the most recent data, click **Refresh**.

As you prepare to filter dashboards, keep these considerations in mind.

- Fields that are used in a dashboard filter must be included in the source report’s layout.
- You can’t add filters to dashboards that contain Visualforce or s-control widgets.
- You can’t filter on bucket fields, but you can use a source report that's filtered on a bucket field in your dashboard.
- Filters aren’t applied when you schedule or email a dashboard.
- Filtering isn’t supported for widgets created from a joined report chart.
- You can’t use custom summary formulas in dashboard filters.
- Filters aren’t applied in dashboard subscription emails. If you subscribe to a filtered dashboard, the emailed dashboard is displayed without any filtering.

1. **[Add a Dashboard Filter](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_editing.htm&release=264.0.0&type=5)**  
    To create a dashboard filter, select a field that contains the information that you want to filter, then specify the values that you want your filter to match.
2. **[Apply a Dashboard Filter](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_using.htm&release=264.0.0&type=5)**  
    Filter a dashboard to analyze the information interactively. After you filter a dashboard, the filtered view is preserved so that the next time you see the dashboard, data is filtered in the same view.
3. **[Filter Dashboards with URL Parameters in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.dashboards_filter_url.htm&release=264.0.0&type=5)**  
    There’s no need to set up the same filters each time you view your dashboard in Lightning Experience. Create a custom URL that includes the filter values. Then when you access the URL, your dashboard opens with the filters already set. For example, you can customize your Opportunity Stages dashboard with a different URL for each account owner. Or you can create a URL to zero in on the closed deals for a particular account.
4. **[Dashboard Filter Examples](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_examples.htm&release=264.0.0&type=5)**  
    You can view dashboard data from different perspectives by applying filters. A single dashboard with well-chosen filters can do the work of several dashboards. When you apply a dashboard filter, the view is preserved. The next time you view the dashboard, the data is filtered in the same way. To provide the filtered dashboard view to others, you can create a URL to post or email.