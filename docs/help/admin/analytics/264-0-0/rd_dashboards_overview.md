---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9501328460aa93dfa742f3a0ca8968807b1626416ac507ad5d41cf2ccc7c8619
title: Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dashboards_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97fc5775ce951e34bcb25209f022e4effe0696d5a4668e341a77bcf01987e6a6
description: Dashboards help you visually understand changing business conditions so you can make decisions based on the real-time data you’ve gathered with reports. Use dashboards to help users identify trends, sort out quantities, and measure the impact of their activities. Before building, reading, and sharing dashboards, review these dashboard basics.
products:
  - Cross Cloud
release: "264"
---
# Dashboards

Dashboards help you visually understand changing business conditions so you can make decisions based on the real-time data you’ve gathered with reports. Use dashboards to help users identify trends, sort out quantities, and measure the impact of their activities. Before building, reading, and sharing dashboards, review these dashboard basics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Dashboards don’t support localization.

As you prepare to curate your Salesforce data with dashboards, keep these tips in mind:

- Reports provide all the data shown in a dashboard. Dashboards can show data from more than one report.
- When refreshing a dashboard, all the data-providing reports must run. If the reports take a long time to run, then the dashboard does too.
- Dashboards are shared via folders. Whomever has permission to the folder your dashboard is saved in also has access to your dashboard. Ensure that you save your dashboard in an appropriate folder.

Before creating or reading a dashboard, familiarize yourself with these features and concepts.

Dashboard Editor

The Dashboard Editor is a visual, drag-and-drop tool, which you use to create dashboards and edit existing ones. The Dashboard Editor is where you add, edit, and arrange dashboard widgets.

To launch the Dashboard Editor, click **New Dashboard**.

Widgets

Dashboards are made up of widgets. Each widget contains a chart or metric that shows data from one report. Different widgets can show data from different reports. In Salesforce Classic, widgets are called components.

Running User (Viewing As)

In Salesforce, different users have different permissions to access data. A dashboard only displays data that the dashboard’s running user can access.

For example, say you’re viewing a dashboard describing Leads. Emily is a sales operations manager who sees all Leads, and Marcus is a direct sales specialist who sees only the leads he owns. If Emily is the dashboard’s running user, then the dashboard shows data about all the Leads in Salesforce. If Marcus is the running user, then the dashboard only shows data about Leads that Marcus owns.

1. **[Build a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_build.htm&release=264.0.0&type=5)**  
    When you’re ready to share Salesforce data with colleagues, build a dashboard. Dashboards let you curate data from reports using charts, tables, and metrics. If your colleagues need more information, they can view your dashboard’s data-supplying reports.
2. **[Filter a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_overview.htm&release=264.0.0&type=5)**  
    Dashboard filters make it easy for users to apply different data perspectives to a single dashboard. Filtering rules apply to fields from the dashboard’s source reports. After filters are defined, a user viewing the dashboard can select a filter to visualize the data of most interest. The filtered view is remembered - the next time the user visits the dashboard, the same filtered view is shown.
3. **[Control Dashboard Data Visibility](https://help.salesforce.com/s/articleView?id=analytics.dashboards_view_as_overview.htm&release=264.0.0&type=5)**  
    A dashboard displays data from each widget’s source report. You can control which data is visible based on the running user.
4. **[Subscribe to or Schedule Dashboards](https://help.salesforce.com/s/articleView?id=analytics.dashboards_subscribe_overview.htm&release=264.0.0&type=5)**  
    Set up automatic dashboard refreshes and receive refreshed dashboard results by email on a schedule that you set. If you start your week by reviewing your Sales Overview dashboard, expedite your morning by subscribing to the dashboard. After subscribing, you can have it automatically refreshed and in your email inbox each Monday morning at 8:00 AM.
5. **[Link from Dashboard Widgets in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.dashboards_link_from_component_overview_lex.htm&release=264.0.0&type=5)**  
    A sales overview dashboard is a great way for teams to collaborate on opportunities because it provides a complete picture of your pipeline. Dashboard widgets already link to source reports, so you can get more details. Link to other destinations to take action on the data.
6. **[Work with Dashboards](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_run_read.htm&release=264.0.0&type=5)**  
    Click a dashboard’s name to run it. Dashboard charts are interactive, so hover and click them to get more information. From refreshing dashboard data to sharing dashboard widgets, there are lots of ways to use dashboards to keep yourself and your team informed and collaborating.
7. **[Organize Dashboards](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_organize.htm&release=264.0.0&type=5)**  
    Keep your dashboards at your fingertips by embedding them around Salesforce, printing them, or deleting dashboards that you don’t need anymore.
8. **[Post Lightning Dashboards to Slack](https://help.salesforce.com/s/articleView?id=analytics.dashboards_post_to_slack.htm&release=264.0.0&type=5)**  
    Share analytics with colleagues across your Slack workspaces and channels. Recipients can view dashboard details, share, subscribe, view a snapshot of the dashboard with the latest data, and quickly open the dashboard in Salesforce.
9. **[Why Doesn't My Dashboard Display the Data I Expect?](https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_why_display_this_data.htm&release=264.0.0&type=5)**  
    If you’re not seeing the data that you expect, refresh for the latest data, check that you have the right running user, and verify your dashboard data sources.
10. **[Improve Dashboard Performance: Best Practices](https://help.salesforce.com/s/articleView?id=analytics.improving_dashboard_performance.htm&release=264.0.0&type=5)**  
    If a dashboard is running slowly, it likely because of inefficient source reports or because many people are refreshing it at once. By optimizing source reports and planning dashboard refreshes, a slow dashboard can be sped up. Follow the tips in this guide to speed up sluggish dashboards!
11. **[Improve Dashboard Performance](https://help.salesforce.com/s/articleView?id=analytics.dashboards_performance.htm&release=264.0.0&type=5)**  
    Dashboard refresh times can vary based on available resources. Since Salesforce is built on a multi-tenant structure, dashboard refreshes are processed in a queue. Refreshes tend to complete faster off peak hours, when more resources are available. Other factors like caching can also affect dashboard refresh times.