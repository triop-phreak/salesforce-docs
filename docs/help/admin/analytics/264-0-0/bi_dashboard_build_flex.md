---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ba48359e7727aa6b2683b20f0c7aa5312a97c35c89a44da588dbed0576cc79
title: Build CRM Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_build_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_build_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8e9f54bb571d110c00c0cff53000b55de25db2877d0b1a5e43f0d25b2f8dc1c
description: Build a CRM Analytics dashboard to continuously monitor key metrics of your business, analyzing the results by key dimensions, like region, products, and time period. Add interactive charts that synthesize information into an easy-to-read format. To complement the charts, add tables that show record-level details. Add filters to allow dashboard viewers to change the focus of the results. Create customized layouts to optimize the display of a dashboard on different types of devices, like mobile phones, tablets, and desktops.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Build CRM Analytics Dashboards

Build a CRM Analytics dashboard to continuously monitor key metrics of your business, analyzing the results by key dimensions, like region, products, and time period. Add interactive charts that synthesize information into an easy-to-read format. To complement the charts, add tables that show record-level details. Add filters to allow dashboard viewers to change the focus of the results. Create customized layouts to optimize the display of a dashboard on different types of devices, like mobile phones, tablets, and desktops.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Prior to the Winter '20 release, queries were called steps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Watch a Demo: [![Play button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/play_btn.png) Build Interactive CRM Analytics Dashboards (English Only)](https://salesforce.vidyard.com/watch/6aA4EKE9jbuhqC2fLoHt85)

Get Hands-On Training with Trailhead: [CRM Analytics Dashboard Building Basics](https://trailhead.salesforce.com/modules/wave_dashboard_designer_basics)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note For you to create and edit dashboards with the dashboard designer, the admin must enable it in CRM Analytics setup—it’s enabled by default—and must grant you the Create and Edit CRM Analytics Dashboards user permission.

This section discusses how to build dashboards with the dashboard designer. The dashboard designer is the newer designer that offers additional features to help you build dashboards more quickly and easily. Use a template to create a dashboard with a predefined design. Use the wizards to quickly build widgets. Use drag-and-drop, snap-to-grid, and browser reflow to effortlessly add, position, and align widgets in a dashboard.

1. **[Create a CRM Analytics dashboard with a Template](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_create_flex.htm&release=264.0.0&type=5)**  
    Dashboard templates speed your analytics development by automatically creating dashboards. Some provide blank layouts that you populate with data, while other “smart” templates create dashboards that require little to no additional configuration.
2. **[Create and Manage Dashboards with Reusable Components](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_components.htm&release=264.0.0&type=5)**  
    Dashboard components are a type of dashboard widget that can contain other widgets, pages, and Lightning Web Components. Use dashboard components to manage and reuse groups of charts, tables, filters, text, and more in multiple dashboards. Use Lightning Web Components to bring custom Lightning Experience functionality directly into dashboards.
3. **[Transform Tabular Data with Repeater Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_repeater_widgets.htm&release=264.0.0&type=5)**  
    Use repeater widgets to show select fields from a query in a scrollable list in your dashboard. Create a customized layout of text, numbers, charts, and images in a repeater widget, and your dashboard users can scroll through a stylized view of query data.
4. **[Make Real-Time Decisions with an Input Widget](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_input_widgets.htm&release=264.0.0&type=5)**  
    Perform speculative analysis to assess risk and develop recommendations for your business in real time. Use values from the input widget as a data source, and see its effect on your dashboard metrics without manual calculations.
5. **[Create Dashboard Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_pages.htm&release=264.0.0&type=5)**  
    Make the information on a dashboard easier to digest by chunking the content into multiple pages. And with fewer queries per page, dashboard performance increases. With pages, you can tell a story by creating a dynamic pathway through your dashboard. Depending on how you lay out your pages, you can also create some cool effects as you transition from one page to the next.
6. **[Add Widgets to the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_add_flex.htm&release=264.0.0&type=5)**  
    Widgets are the basic building blocks of a dashboard. In the dashboard designer, you can add different widgets to perform functions. For example, widgets can calculate key performance indicators, filter dashboard results, visualize your data using interactive charts, and show record-level details in tables.
7. **[Copy and Paste Widgets Across Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_copy_paste_widgets.htm&release=264.0.0&type=5)**  
    Copy widgets such as text and charts, then paste them in another dashboard and still keep the original widget orientation, styling, and queries.
8. **[Manage Queries for Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_steps_create.htm&release=264.0.0&type=5)**  
    Queries return results that are displayed in widgets. For example, a number widget displays the result of a calculation that is defined in a query. Queries can be built on a data source, like a dataset or a Salesforce object. They can also be “custom queries” created with user-defined values.
9. **[Make the Dashboard Widgets Interactive](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_interactive.htm&release=264.0.0&type=5)**  
    You can make the widgets in CRM Analytics dashboards interactive. For example, you can filter a widget to show only results for the region that’s selected in a list widget. Or, the value of a number widget can change to red when it falls below a threshold. An interaction can also provide progressive navigation and exploration, revealing detailed information with a single click action.
10. **[Set Initial Selections and Global Filters in the Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_initial_selections_and_global_filters.htm&release=264.0.0&type=5)**  
    Set the initial selections and global filters that appear when the dashboard first opens. To analyze the results from a different angle, the dashboard viewer can change the initial selections and, if configured, global filters while viewing the dashboard.
11. **[Generate Unique CRM Analytics Dashboard Layouts for Different Devices](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_select_flex.htm&release=264.0.0&type=5)**  
    After you add widgets to a dashboard, optimize it for viewing on smaller screens. For example, remove widgets from a layout for on-the-go mobile users, and rearrange widgets for users with tablet-sized screens.
12. **[Optimize Dashboard Performance](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_inspector.htm&release=264.0.0&type=5)**  
    Before you finalize the dashboard, run a performance check on the dashboard and its queries to ensure that everything is running optimally. The dashboard inspector identifies different types of bottlenecks, such as slow queries and networks, and provides recommendations to improve performance. Because dashboard layouts can contain different widgets (and queries), run the inspector on each layout. If a dashboard contains multiple pages, you can run the inspector for all pages. The inspector initially provides results only for the current page.
13. **[Keyboard Shortcuts for Building CRM Analytics Dashboards and Lenses](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_keyboard_shortcuts.htm&release=264.0.0&type=5)**  
    You can do some basic actions from your keyboard.
14. **[Restore a Previous Version of a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_restore.htm&release=264.0.0&type=5)**  
    CRM Analytics uses version history to back up dashboard versions when you edit them so you can restore a previous version.
15. **[Collaborate on a New Dashboard Version Behind the Scenes](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_publisher.htm&release=264.0.0&type=5)**  
    CRM Analytics users can add themselves to the list of dashboard publishers so they can edit and test new versions of the dashboard. Other CRM Analytics users continue to see a live version until a publisher makes the draft the live version.

#### See Also

- [Best Practices for Building Your Own CRM Analytics Dashboard](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_build_tips.htm&release=264.0.0&type=5 "Follow best practices to design and build useful, effective CRM Analytics dashboards, while minimizing rework and addressing potential gaps.")