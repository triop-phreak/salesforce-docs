---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 217ebdf57e3e5c5181591320e5a92c333369c8650eb1217393cac65ddf7f9477
title: View Data in a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mobile_viewing_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_viewing_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5099671cb84d6fbb8554b331ed7252dce23bd7470d74ef1d34277a3e99f0228
description: A dashboard tells you a specific, focused story about data by using a curated set of lenses and widgets. For example, a dashboard can effectively summarize your company’s support cases.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View Data in a Dashboard

A dashboard tells you a specific, focused story about data by using a curated set of lenses and widgets. For example, a dashboard can effectively summarize your company’s support cases.

A quick glance at this dashboard shows that 17 cases across all account regions are escalated:

![Viewing a Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_view.png)

Dashboard are interactive. You can tap charts, buttons, and other elements to dynamically filter and drill into data.

Let’s see how many escalated cases originate from North America. Directly under Account Region, tap **All**, and then select **AMER**. Note how all the data in the dashboard is instantly updated to represent the North American region and that 11 cases originating from North America are escalated:

![Filtered Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_filter.png)

Next, let’s get more information about the escalated cases from North America. Tap the Escalated data bar. Note how the entire dashboard is updated again:

![Selecting a Data Point](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_select_data_point.png)

Now let’s get specific information about these North American escalated cases. Double-tap the chart to view it in full screen mode:

![Maximized dashboard chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_max_android.png)

While in full screen mode, you can explore the chart in a lens.

- Tap **![Deselect](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_deselect.png) Deselect** to explore all of the data in the lens.
- Tap **![Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_details.png) Details** to see a table of data about the escalated cases.
- Tap **![Drill In](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_button_drill_in.png) Drill In** to chart information about the escalated cases. Drilling in filters by escalated cases, then lets you group by other dimensions.

Most of what you see in a dashboard is interactive or dynamic. Try tapping around and see what happens!

- **[Filter Your Data](https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_explore_filter.htm&release=264.0.0&type=5)**  
    Apply global filters in a dashboard to focus on the subset of data that’s most relevant for your business unit, project, or management team.
- **[Return to the Initial View](https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_explorer_view_history.htm&release=264.0.0&type=5)**  
    Exploring your data can lead you down many paths. Not all of them are fruitful, and that’s OK. To go back to the dashboard’s original state, or just see those nifty animations again, you can use the reset option to quickly return to the initial view.