---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06f4d300b4308dc6aff94ad17241995dd82f3bf1d6e627a9ec89e4725295abee
title: Best Practices for Effective Dashboards
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f61eb4cf65d7604ba7c6b3d77915f90d119fb1e81abb7ea41a5de6adce5ad19
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Best Practices for Effective Dashboards

A well-designed dashboard can align your organisation's efforts, help uncover key insights, and speed up decision-making. Use this topic for tips on best practices for creating effective dashboards in Tableau.

## What's your goal?

### Know your purpose and audience

The best visualisations have a clear purpose and work for their intended audience. What is it that you want to say with this dashboard? Are you presenting a conclusion or a key question?

Besides knowing what you're trying to say, it's important to know who you're saying it to. Does your audience know this subject matter extremely well or will it be new to them? What kind of cues will they need? Thinking about these questions before you head into the design phase can help you create a successful dashboard.

### Leverage the most-viewed spot

Most viewers scan web content starting at the top left of a web page. Once you know your dashboard's main purpose, be sure to place your most important view so that it occupies or spans the upper-left corner of your dashboard. In the dashboard below, the author decided that the map view holds the key message.

![A map of the United States, bar charts depicting profit by state and tables detailing profit by segment and sales with average profit by sub-category.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dashboard_best_practices3.png)

## Design for the real world

### Author at your final display size

By default, Tableau dashboards are set to use a fixed size and if you keep this setting, be sure to construct your visualisation at the size it will be viewed at. You can also set Size to Automatic, which makes Tableau automatically adapt the overall dimensions of a visualisation based on screen size. This means that if you design a dashboard at 1300 x 700 pixels, Tableau will resize it for smaller displays – and sometimes this results in scrunched views or scrollbars. The Range sizing feature is helpful for avoiding this.

![A menu for choosing a fixed or relative size on a Dashboard, with option for a device preview.](/tableau/current/en-gb/pro/desktop/en-gb/Img/sizing3.png)

If you're using Tableau Desktop to create dashboards, you can also design for specific device layouts, so that on tablets, for example, your dashboard contains one set of views and objects, and on phones it displays another. See [Create Dashboard Layouts for Different Device Types](https://help.tableau.com/current/pro/desktop/en-gb/dashboards_dsd_create.htm) for steps.

### Limit the number of views

In general, it's a good idea to limit the number of views you include in your dashboard to two or three. If you add too many views, visual clarity and the big picture can get lost in the details. If you find that the scope of your story needs to grow beyond two or three views, you can always create more dashboards.

Too many views can also interfere with the performance of your dashboard after it's published. See [Make Visualisations Faster](https://help.tableau.com/current/pro/desktop/en-gb/perf_visualization.htm) for more details on performance.

![Limit the number of views on your dashboard.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dashboard_best_practice1.gif)  
Click the image to replay it.

## Add interactivity to encourage exploration

### Show filters

Filters help users specify which data is shown in the view.

To turn on filters for a field:

- In Tableau Desktop – Right-click the field in the Data window and select **Show Filter**.
- In Tableau Server or Tableau Cloud – In the toolbar click Show/Hide Cards > Filters.

You can customise each filter for different types of data. For example, you can show filters as multi-select check boxes, single select radio buttons, or drop-down lists, etc. You can include a search button, the option to show all fields, null controls, and more. You can also edit the title of a filter to give your viewers clear instructions for interacting with the data.

![A table displays profit by segment for different categories and subcategories for furniture, office supplies and technology.](/tableau/current/en-gb/pro/desktop/en-gb/Img/best-practice-viz-design7.png)

### Enable highlighting

You can use the **Highlight** button on the toolbar to set up highlighting between views. When highlighting is turned on, a selection in one view will highlight related data in the other views. You can turn on highlighting for all fields or select specific fields. For more information about the different methods you can use to highlight data, see [Highlight Actions](https://help.tableau.com/current/pro/desktop/en-gb/actions_highlight.htm).

You can also display a highlighter that allows your customers to highlight parts of a view based on what they enter or select.

To display a highlighter:

1. Go to the worksheet where the view is (or select Go to Sheet from the dashboard).
2. Right-click on the field you want to highlight – it must be a discrete field – and choose Show Highlighter:
    
    ![A table showing profit by segment, with the context menu expanded and the Show Highlighter option selected and highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dashboard_best_practices4.png)
    
    In the highlighter, your users will be able to select or enter terms to highlight data in the view:
    
    ![A table showing profit by segment, with search text entered in the highlight sub-category configuration options.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dashboard_best_practices5.png)