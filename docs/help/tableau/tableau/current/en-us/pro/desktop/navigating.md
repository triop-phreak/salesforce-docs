---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaccb6e649f8128828f225ff40b5a65557d6dc2c50770de1f925a1f6891b6e44
title: Tour Your Tableau Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/navigating.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/navigating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06a2f3964646ef2e3ceead24fa0308e80ab7a9d12e5dd58957fb8f07045393fb
description: Tour your Tableau site to find projects, workbooks, views, and data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Tour Your Tableau Site

When you sign in to Tableau Server or Tableau Cloud, the first page you see looks similar to the following example.

![Home page](/tableau/current/en-us/pro/desktop/en-us/Img/home_overview_262.4.png)

- **A** - [Site picker](#Identify) (if you have access to more than one site)
- **B** - Home
- **C** - Navigation menu
- **D** - Notifications
- **E** - [Your content and account settings](https://help.tableau.com/current/pro/desktop/en-us/useracct.htm)

You might see additional features if your site is licensed for Data Management, which includes Tableau Catalog, Tableau Prep Conductor, and other data management features. When Tableau Catalog is enabled, you can see an External Assets page, view data lineage information, and more. You can also see virtual connections listed as another Tableau content type. To learn more, see Use Data Management in the [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_overview.htm) or [Tableau Server](https://help.tableau.com/current/server/en-us/dm_overview.htm) help.

Also from the Home or Explore pages you can upload workbooks directly to your Tableau site. Starting in Tableau Cloud version 2026.2.4 you can also upload flows. For more information, see [Upload Workbooks to a Tableau Site](https://help.tableau.com/current/pro/desktop/en-us/upload.htm), or [Manage a Flow](https://help.tableau.com/current/online/en-us/prep_conductor_manage_flow.htm).

## Browse and find content

To see all of the content you have access to across your Tableau site, from the navigation menu, click Explore. Your site role and permissions determine the content that you can see and the options that are available.

![Explore page](/tableau/current/en-us/pro/desktop/en-us/Img/navigate_site.png)

- **A** - Content type menu
- **B** - [Quick search](https://help.tableau.com/current/pro/desktop/en-us/search.htm#Quick)
- **C** - Filter the results

By default, Explore shows Top-Level Projects. To see other types of content, select them from the drop-down content type menu.

![Explore content type menu](/tableau/current/en-us/pro/desktop/en-us/Img/explore_content_type.png)

### Projects

Projects provide a way to organize the content on your site. Top-level projects can contain other (nested) projects, forming a hierarchy that you navigate like the file system on your computer.

When you open a project, you see all of the content that project contains on a single page, including any nested projects.

![Project page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_project.png)

To see only specific content types in a project, click the Content Type drop-down menu and select the content types you want to see. You can select the Show Workbooks as Views option to see all of the individual views and custom views within a workbook displayed on the project page.

![Project ontent type menu](/tableau/current/en-us/pro/desktop/en-us/Img/content_type.png)

### Workbooks

A workbook page shows the views included in the workbook, the data sources used by the workbook, metrics created from the views in the workbook, custom views, user subscriptions to either the workbook or to individual views, lineage data (if Tableau Catalog is enabled), and usage statistics.

![Workbook page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_wkbks.png)

For more information about creating workbooks, see [Creators: Get Started with Web Authoring](https://help.tableau.com/current/pro/desktop/en-us/getstarted_web_authoring.htm).

### Views

A view page displays options for interacting with the view, including sharing, subscribing, and editing. The options available in the toolbar vary depending on the site configuration and your permissions.

![View page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_view.png)

When a workbook is published from Tableau Desktop with the Show sheets as tabs option selected, you can see each sheet by clicking the tabs below the view toolbar.

![Tableau cloud toolbar with navigation options for Overview, Product, Customers, Shipping, Performance, Commission Model, Order Details, Forecast, and What If Forecast. The menu bar includes buttons to edit data and view the original data.](/tableau/current/en-us/pro/desktop/en-us/Img/nav_tab_view1.png)

For more information about working with views, see [What Can I Do with a Tableau Web View?](https://help.tableau.com/current/pro/desktop/en-us/viewer_tut.htm).

### Metrics

A metric page shows the current value for the metric, the time the metric last refreshed, and details about the metric, such as the owner, description, and definition. If the metric has a date dimension as part of its definition, it will show a timeline that displays historical values for the metric.

![Metric page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_metric.png)

For more information about metrics, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/pro/desktop/en-us/metrics_create.htm).

**Retirement of the legacy metrics feature**

Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience to track metrics and ask questions of your data. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm) to learn about the new experience and [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm) for the retired feature.

### Data sources

A data source page shows connections to databases or file-based data, as well as the workbooks connected to the data source. If the data source is an extract, the page shows scheduled extract refreshes.

You can use Ask Data to investigate your data right from the data source page. Type a question and instantly get a visualization as an answer. For more information, see [Automatically Build Views with Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data.htm).

![Data source page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_dspage.png)

When viewing a list of data sources, to see connection and authentication details, from the Show As menu, select Connections.

![Data source menu options](/tableau/current/en-us/pro/desktop/en-us/Img/contentanal_ds_show.png)

### Ask Data lenses

An Ask Data lens provides a curated subset of data from a data source, making it easier for you to find relevant answers to your questions. For more information, see [Create Lenses that Focus Ask Data for Specific Audiences](https://help.tableau.com/current/pro/desktop/en-us/ask_data_lenses.htm#ask_data_lenses.htm).

![Ask Data lens page](/tableau/current/en-us/pro/desktop/en-us/Img/ask_data_lens_page.png)

### Data roles

A data role page shows custom data roles published to your site or server. You can create custom data roles in Tableau Prep Builder using the field values in your data set and publish them to Tableau Server or Tableau Cloud to share with others. You can use data roles to validate field values when cleaning your data.

![A table displaying data role values, complete with a search bar and a partial list of names.](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_data_role.png)

For more information about creating and using data roles to clean data, see [Use Data Roles to Validate Your Data](https://help.tableau.com/current/prep/en-us/prep_validate_data.htm) in the Tableau Prep online help.

### Flows

The flow page enables you to view, edit, monitor, and maintain your flow and run it on demand. If you have a Data Management license with Tableau Prep Conductor enabled, you can schedule your flow to run or set up linked tasks to run multiple flows one after the other.

![Flow page](/tableau/current/en-us/pro/desktop/en-us/Img/mycontent_flow.png)

For more information about working with flows, see [Keep Flow Data Fresh](https://help.tableau.com/current/prep/en-us/prep_conductor_overview.htm) in the Tableau Prep help.

### Virtual connections

Virtual connections provide a central access point to data. You can use a virtual connection to create a data source, workbook, or flow. You can trust that the data is fresh because the extract refresh schedule has already been set. And you can share content freely, knowing that you won't put security at risk because data policies that apply row-level security are always enforced. For more information, see Use a Virtual Connection in the [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_vconn_use.htm) or [Tableau Server](https://help.tableau.com/current/server/en-us/dm_vconn_use.htm) help.

![Selecting a virtual connection when connecting to data](/tableau/current/en-us/pro/desktop/en-us/Img/dm_vconn_content_type_tour.png)

## Access important content quickly

In addition to browsing content in projects, take advantage of the following areas of your site to keep track of the items that are important to you:

- Personal Space - a private location for Explorers and Creators to save or edit work. For more information, see [Create and Edit Private Content in Personal Space](https://help.tableau.com/current/pro/desktop/en-us/personal_space.htm).
- Favorites - Add any type of content to your favorites.
- Recents - See the views, metrics, and flows you have most recently accessed.
- Shared with Me - Find items that other users have sent you.
- Collections - Create your own collection of related items, or access collections made by other users. For more information, see [Organize Items in a Collection](https://help.tableau.com/current/pro/desktop/en-us/collections.htm).

## View content as list or grid

You can display content as a list or as a grid of thumbnails by clicking the View As icons.

Here's the list view:

![List view](/tableau/current/en-us/pro/desktop/en-us/Img/navigate_list.png)

In list view:

- ![Project icon](/tableau/current/en-us/pro/desktop/en-us/Img/project_icon.png) indicates a project
- ![Workbook icon](/tableau/current/en-us/pro/desktop/en-us/Img/wkbk_icon.png) indicates a workbook
- ![View icon](/tableau/current/en-us/pro/desktop/en-us/Img/view_icon.png) indicates a view
- ![Metric icon](/tableau/current/en-us/pro/desktop/en-us/Img/metrics_icon.png) indicates a metric
- ![Ask Data lens icon](/tableau/current/en-us/pro/desktop/en-us/Img/lens_icon.png) indicates an Ask Data lens
- ![Data source icon](/tableau/current/en-us/pro/desktop/en-us/Img/datasource_icon_published.png) indicates a data source
- ![Data role icon](/tableau/current/en-us/pro/desktop/en-us/Img/data_role_icon.png) indicates a data role
- ![Flow icon](/tableau/current/en-us/pro/desktop/en-us/Img/flow_icon.png) indicates a flow
- ![Virtual connection icon](/tableau/current/en-us/pro/desktop/en-us/Img/vconn_icon.png) indicates a virtual connection

And here's the grid view:

![Thumbnail view](/tableau/current/en-us/pro/desktop/en-us/Img/navigate_thumbnail.png)

In grid view, you can hover over thumbnails to see details about the content.

![Tooltip for a view](/tableau/current/en-us/pro/desktop/en-us/Img/content_tooltip.png)

## Sort content

To sort items, click the Sort By drop-down menu. You can sort by characteristics such as name, owner, number of views, and creation date.

This example shows the sort options for number of page views.

![Selecting sort option](/tableau/current/en-us/pro/desktop/en-us/Img/nav_sort.png)

You can also sort a list by clicking the column heading. An arrow indicates the order: ascending (up arrow) or descending (down arrow).

![Clicking heading to sort](/tableau/current/en-us/pro/desktop/en-us/Img/navigate_list_sort.png)

## Identify and navigate sites

Each site on Tableau Server and Tableau Cloud has a name and an ID.

On Tableau Server, if only one site exists, that site is named Default. When you’re signed in to the Default site, the browser URL looks something like this:

https://server-name/#/home

If you have access to multiple sites, you select one when you sign in.

On Tableau Cloud or an instance of Tableau Server running multiple sites, the browser URL includes #/site/ followed by the site ID. If the URL doesn't include /site, then you’re signed in to the Default site.

The following URL shows an on-premises Tableau Server site whose site ID is finance:

**https://localhost/#/site/finance/home**

Once signed in, you can navigate to another site by selecting it from the site picker. If you have access to only one site, you will not see the site picker.

![Site menu](/tableau/current/en-us/pro/desktop/en-us/Img/ms_sitemenu2.png)

## Tableau Pulse

Available for Tableau Cloud, Tableau Pulse helps you to stay up to date with your data by providing insights about metrics. You can follow metrics to receive a digest with changes to your data via email or Slack, and you can visit a metric's details page on Tableau Cloud to ask questions of the data and learn more.

![Pulse metric overview](/tableau/current/en-us/pro/desktop/en-us/Img/pulse_metric_details.png)

Metrics in Tableau Pulse are based on data sources published to your Tableau site, but Tableau Pulse metrics are separate from the other content on your site and don't appear in projects under Explore. To access Tableau Pulse, from the navigation menu, select Pulse. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm).

![Pulse entry point in the site navigation](/tableau/current/en-us/pro/desktop/en-us/Img/pulse_nav_entry.png)