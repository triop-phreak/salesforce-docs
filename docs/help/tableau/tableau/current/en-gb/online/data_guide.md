---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 303f46b78d91adf93ef3d8fa06663951d17c4c593ed22f8fa7bb61676e03b2dc
title: Explore Dashboards with Data Guide
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/en-gb/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efd8b2e29758158974db82ddee04cd4348b4075bb57b745d8652536a0741c8da
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Explore Dashboards with Data Guide

Have you ever discovered a new Tableau dashboard and wondered what the data means or how to use it? Or, have you ever published a new dashboard and wished that you could include instructions about how to use your dashboard?

Data Guide provides helpful information about a dashboard and insights about the data behind it. Data Guide allows dashboard creators to provide more explanatory context for end users – like descriptions and links to resources – directly in the dashboard. And Data Guide automatically surfaces insights powered by [Explain Data](https://help.tableau.com/current/pro/desktop/en-gb/explain_data.htm) to help users find outliers and learn about explanations for a mark. Explain the Viz (powered by Explain Data) identifies outlier measures and potential key drivers behind them.

These contextually relevant details can help dashboard users navigate and use new dashboards more easily, allowing users to find insights faster, trust that they’re looking at the right data, provide context for data and establish confidence in their understanding of the viz.

Alternatively, if you have a Tableau Cloud site with Tableau+, you can use Tableau Agent’s Dashboard Narratives feature to explore your dashboard using AI. For more information, see [Create Dashboard Narratives with Tableau Agent (Beta)](https://help.tableau.com/current/pro/desktop/en-gb/dashboard-narratives.htm).

## Customise Data Guide as an author

1. From your dashboard, choose the Edit button.
2. Choose Data Guide in the toolbar.
3. In the Data Guide pane, type a description to help your end users understand the purpose of your dashboard.
4. Select Add link, and enter a descriptive label for your link text and the URL.
5. Choose OK.
6. Select a viz (a sheet in the dashboard). Data Guide updates automatically so you can add a description and resources that are relevant to each viz in your dashboard.
7. Type a description, and add links relevant to the viz.
8. Choose OK.

> [!TIP]
> 
> To use Data Guide to write custom alt text to improve the accessibility of your vizzes, see [Show more text and make it helpful](https://help.tableau.com/v0.0/pro/desktop/en-gb/accessibility_create_view.htm#show-more-text-and-make-it-helpful).

## Explore Data Guide as a dashboard user

1. From the dashboard, choose Data Guide in the toolbar.
2. Read the description of the dashboard and explore resources provided by the dashboard author.
3. Expand Data in This Dashboard and Detected Outliers to learn more about the underlying data used in the dashboard.
4. Select a viz (an object in the dashboard).
5. Read the description of the viz and explore resources provided by the dashboard author.
6. Expand Data Summary and Detected Outliers to learn more about data in that viz.
7. Select a mark or multiple marks, such as a bar on a chart or a region on a map, to see information about Data in This Mark and Applied Filters. Select a single mark to see possible Explanations for its value.  
      
    ![Short animation showing how the Data Guide displays different information when you click on a dashboard, viz or mark](/tableau/current/en-gb/online/en-gb/Img/data_guide_ovw.gif)

## Explore Data Guide at different levels

By default, Data Guide is closed when you open a workbook. And you can open Data Guide in the toolbar. At the top of the Data Guide pane, you see the name of the dashboard or viz that you selected. As a dashboard author, you can write descriptions for both the dashboard and for individual vizzes that make up your dashboard.

### Understand dashboard-level details

At the dashboard level, Data Guide:

- Displays the dashboard’s name, author and last published date.
- Can include a description written by the dashboard author and links to related resources, such as videos or wiki pages.
- Lists the data sources used by the dashboard and details about the data, such as which dimensions and measures are used.
- Reveals detected outliers in the dashboard that are identified by Explain Data. For more information, see [Get Started with Explain Data](https://help.tableau.com/current/online/en-gb/explain_data_basics.htm).  
      
    ![The Data Guide pane at the dashboard level](/tableau/current/en-gb/online/en-gb/Img/data_guide_dashboard_level.png)

### Understand viz-level details

When a user selects a specific viz (dashboard object), Data Guide:

- Displays the viz’s name.
- Can include a description written by the dashboard author and links to related resources, such as videos or wiki pages.
- Lists the data sources used by the dashboard, including the dimensions and measures used.
- Lists applied filters and data used in the viz, so you can identify how the data is being influenced by filters that users interact with. Only filters that a user can change are shown.
- Has a summary of the data used in the viz, including the number of data points and sorting details.
- Reveals detected outliers in the viz that are identified by Explain Data. For more information, see [Get Started with Explain Data](https://help.tableau.com/current/online/en-gb/explain_data_basics.htm).  
      
    ![The Data Guide pane at the viz level](/tableau/current/en-gb/online/en-gb/Img/data_guide_viz_level.png)

### Understand mark-level details

When a user selects a mark (or marks) such as region on a map, Data Guide:

- Displays the name of the mark.
- Lists applied filters and data used in the viz, so you know what’s included and what’s excluded.
- Reveals detected outliers in the viz that are identified by Explain Data. For more information, see [Get Started with Explain Data](https://help.tableau.com/current/online/en-gb/explain_data_basics.htm).
    
      
    ![The Data Guide pane at the mark level](/tableau/current/en-gb/online/en-gb/Img/data_guide_mark_level.png)

### Get Tableau Pulse metric recommendations

In Tableau Cloud, when a user selects a viz, Data Guide shows recommended metrics based on the fields used in that viz. Users can select a recommendation to continue configuring it in Tableau Pulse. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-gb/pulse_create_metrics.htm).

If there are no fields that can be recommended, but the data source used by the viz is a published data source, users can select the data source to connect to in Tableau Pulse. If Data Guide can't recommend metrics, fields or a data source, users can still open Tableau Pulse to create metrics from scratch.

![The Data Guide pane showing recommended metrics](/tableau/current/en-gb/online/en-gb/Img/pulse_data_guide_bootstrapping.png)

## Control Data Guide visibility

By default, Data Guide is closed when you open a workbook. When you open or close Data Guide, it remains in this state for all workbooks on the site. In 2023.1 or later, a site administrator can hide Data Guide for all users. This removes the Data Guide button from the Tableau toolbar on all workbooks on the site. To hide Data Guide:

1. From the left pane, choose Settings.
2. From the General tab, scroll to Availability of Data Guide.
3. Choose Hide.
4. Choose Save.