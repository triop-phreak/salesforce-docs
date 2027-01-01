---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38637f30f6cff491495b429c4e5232103560bee21191ccebd1a014d0b566ba96
title: "Improve Dashboard Performance: Best Practices"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/improving_dashboard_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.improving_dashboard_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c7937ae7317e07177354ac7c796503022130bad528825aed6d9068f9ad223e
description: If a dashboard is running slowly, it likely because of inefficient source reports or because many people are refreshing it at once. By optimizing source reports and planning dashboard refreshes, a slow dashboard can be sped up. Follow the tips in this guide to speed up sluggish dashboards!
products:
  - Cross Cloud
release: "264"
---
# Improve Dashboard Performance: Best Practices

If a dashboard is running slowly, it likely because of inefficient source reports or because many people are refreshing it at once. By optimizing source reports and planning dashboard refreshes, a slow dashboard can be sped up. Follow the tips in this guide to speed up sluggish dashboards!

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In Salesforce Classic, widgets are called components.

## Use Efficient Source Reports

When you refresh a dashboard, all the source reports run. If source reports take a long time to run, then dashboards based on them take a long time to refresh.

Here's how you can optimize source report performance to make dashboards refresh fast.

Create source reports that run fast

The best way to speed up a slow dashboard is to speed up its source reports. The faster source reports run, the faster the dashboard refreshes!

There are lots of ways to speed up a slow source report.

- Filter report data efficiently
- Remove unnecessary columns
- Hide detail rows
- Write efficient formulas

For a complete guide to improving report performance, see [Improve Report Performance](https://help.salesforce.com/s/articleView?id=analytics.improving_report_performance.htm&release=264.0.0&type=5 "If your report is running slowly, it’s generally because it’s processing a lot of data, which can be reduced with filters and other methods. Review these best practices and recommendations to optimize your report and help it run faster.").

Base your dashboard on as few source reports as possible

Ideally, base your dashboard on a single source report.

Each dashboard widget gets data from one source report, but multiple dashboard widgets can get data from the same source report. Dashboards based on fewer source reports refresh faster than dashboards based on many. The fewer source reports, the fewer reports have to run for the dashboard to gather its data. The fastest refreshing dashboards are based on only one source report.

As a best practice, create one source report that returns lots of data, and then divvy up that data among the dashboard widgets.

For example, say you're creating a sales overview dashboard that shows details on open opportunities and closed opportunities. You could create two source reports, one that returns open opportunities and one that returns closed opportunities. But then your dashboard would have to run two source reports when refreshed. Instead, create a single source report that returns all opportunities and group by status. Now you can create the dashboard using a single source report, which refreshes more quickly than a dashboard with two source reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Source reports refresh asynchronously. That means that when you refresh a dashboard, Salesforce queues each source report to run and then runs them alongside any number of other processes.

Depending on its place in the queue, sometimes a dashboard with only one source report loads a little slower than a dashboard with two source reports. Salesforce must sometimes update a case status, create an account, and send a batch of emails before it can run your dashboard's source report.

Some reports take longer to run than others. A slow source report sometimes takes longer to run than two similar fast source reports.

Sometimes refreshing a dashboard that has only one source report can result in multiple runs of the same source report. Including dashboard widgets with different groupings, applying dashboard filters, and changing a dashboard's running user can all cause the same source report to run multiple times. In these scenarios, having fewer source reports isn't necessarily faster.

In general, dashboards with fewer source reports refresh more quickly than dashboards with lots of source reports.

SEE ALSO

- [Build a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_build.htm&release=264.0.0&type=5 "When you’re ready to share Salesforce data with colleagues, build a dashboard. Dashboards let you curate data from reports using charts, tables, and metrics. If your colleagues need more information, they can view your dashboard’s data-supplying reports.")
- [Edit and Customize Lightning Experience Dashboard Widgets](https://help.salesforce.com/s/articleView?id=analytics.dashboards_components_edit_lex.htm&release=264.0.0&type=5 "Get your Lightning Experience dashboard widgets to show exactly what you want.")

## Refresh Dashboards Sparingly

Refreshing a dashboard queues several processes that Salesforce runs resulting in up-to-date data. Each source report runs, filters are applied, charts are drawn, and so forth. Salesforce limits the number of times each user can refresh a dashboard to one time per minute. This limit ensures that Salesforce doesn't queue the same report runs repeatedly, which also lets other important processes run, like updating cases or creating accounts.

But what happens if many different people refresh the same dashboard all at the same time?

Salesforce limits the number of dashboard refreshes to 200 per hour per org. This limit applies only to dashboard refreshes performed via the REST API or Apex, and it doesn't affect manual dashboard refreshes performed through the user interface. Even with this limit slow-running dashboards can cause busier-than-necessary background process queues, forcing other people to wait. What if 200 people refresh a dashboard and the org limit is reached? Because 200 people refreshed the same dashboard, the other team now must wait up to an hour to refresh theirs.

Salesforce remembers dashboard filter settings for each user. To apply user-specific filter settings, if someone refreshes a filtered dashboard then the dashboard refreshes anew when anyone who has applied a dashboard filter opens it. Filtered dashboards are therefore especially susceptible to reaching the 200 dashboard refresh per hour org limit.

Imagine a scenario in which 10,000 people refresh a dashboard that queues 10 source report runs. Theoretically, 10,000 x 10 = 1,000,000 reports run in the background, but because of the 200 refresh per hour per org limit, 200 x 10 = 2,000 background report runs. Even with quick-running reports, that could take a while!

Instead of having lots of people refresh dashboards at the same time, subscribe to a dashboard. When you subscribe to a dashboard, you set a schedule and set recipients. Salesforce refreshes the dashboard when you schedule it to and then sends the results to the recipients by email. Salesforce caches the data. When people open the dashboard, they see up-to-date data as of the last scheduled refresh and don't need to refresh it again.

1. From the **Dashboards** tab, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Subscribe**.
2. From the Edit Subscription menu, set a refresh schedule.
3. Under Send To, you’re automatically selected as a recipient. To add others or to remove yourself, click **Edit Recipients**. Only people who have permission to access the dashboard are shown.
4. Select recipients and click **Add**.
5. Click **Save**.

The dashboard subscription starts and the dashboard refreshes according to the schedule you set.

For example, suppose that you refresh your opportunity overview dashboard each Monday morning. Instead of manually refreshing the dashboard, subscribe to it and have it emailed to you and the entire sales team each Monday at 8:00 AM (1). By the time you sit down at your desk at 9:00 AM, a recently refreshed dashboard is waiting for you.

![Edit Subscriptions window showing a numbered section with subscription settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dashboards_performance_subscribe.png)

SEE ALSO

- [Refresh Dashboard Data](https://help.salesforce.com/s/articleView?id=analytics.dashboards_refresh.htm&release=264.0.0&type=5 "To get the most current data, refresh a dashboard at any time. The refresh updates the results for every user who has access to the dashboard. Changing filters on a dashboard also refreshes the dashboard, unless there’s existing cached data. You can view when the dashboard was last refreshed under Last Refreshed.")
- [Subscribe to or Schedule Dashboards](https://help.salesforce.com/s/articleView?id=analytics.dashboards_subscribe_overview.htm&release=264.0.0&type=5 "Set up automatic dashboard refreshes and receive refreshed dashboard results by email on a schedule that you set. If you start your week by reviewing your Sales Overview dashboard, expedite your morning by subscribing to the dashboard. After subscribing, you can have it automatically refreshed and in your email inbox each Monday morning at 8:00 AM.")

## Remove Unnecessary Dashboard Widgets

Just as efficient source reports run faster than inefficient ones, dashboards with fewer widgets tend to run faster than dashboards with lots.

Combine multiple widgets into one

Sometimes you can show the data in two or more widgets in one widget. Merging multiple widgets into one means fewer source reports run, which means the dashboard refreshes more quickly.

For example, say that you have a dashboard that has two bar charts. One shows sum of opportunity amount by type, the other shows average opportunity amount by type. Instead of separating these related metrics in two bar charts, consolidate them on a single chart. The dashboard still graphs both sum and average opportunity amount by type, but because it has to render only one widget, it loads faster.

Split a dashboard in two

If you have a dashboard with many widgets that takes a long time to refresh, consider splitting the dashboard in two.

Say that you have one dashboard summarizing both opportunities and cases. Splitting the dashboard in to, one for opportunities and one for cases means faster refreshing dashboards. Using a custom link, you can even link back and forth between dashboards for easy navigation.

Here's how to link from one dashboard to another.

1. From the dashboard builder, edit a widget by clicking **![the pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_pencil.png)**.
2. From the Edit Component menu, enter /lightning/r/Dashboard/dashboard\_id/view, where dashboard\_id is the id of the destination dashboard.
    
    To get the destination dashboard id, open the dashboard and copy the id from the URL. The entry for a destination dashboard with the id 01ZRM0000005KO62AM is /lightning/r/Dashboard/01ZRM0000005KO62AM/view.
3. Click **Update**.
4. Click **Save**.

Now dashboard viewers can navigate from one dashboard to another with direct links.

SEE ALSO

- [Link from Dashboard Widgets in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.dashboards_link_from_component_overview_lex.htm&release=264.0.0&type=5 "A sales overview dashboard is a great way for teams to collaborate on opportunities because it provides a complete picture of your pipeline. Dashboard widgets already link to source reports, so you can get more details. Link to other destinations to take action on the data.")
- [Visit a Link from a Dashboard Widget](https://help.salesforce.com/s/articleView?id=analytics.dashboards_link_from_component_view.htm&release=264.0.0&type=5 "Dashboard builders can link dashboard widgets to Salesforce records or other websites. Visit a link to act on dashboard insights!")