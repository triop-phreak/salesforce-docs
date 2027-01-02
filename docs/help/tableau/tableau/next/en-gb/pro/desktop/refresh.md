---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 706baab522e10fc5c162256e1a41e8134cf0a383c45d14fd652fdc0eaa8e786b
title: Refresh Data or Pause Automatic Updates
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99eb6d55c926292577d1412a92b23125b13f247f0cf3b07e37b8d2d4d4094d45
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Refresh Data or Pause Automatic Updates

Tableau Server and Tableau Cloud let you control how views interact with data sources so you can keep data fresh and improve performance.

## Refresh Data

If a data source is changed (for example, with new fields, field names or data values), the view reflects those changes the next time you load the page. To manually update data while you interact with a view, such as performing several actions at once without updating between each one, click the refresh icon on the toolbar.

![Refresh extract icon.](/tableau/next/en-gb/pro/desktop/en-gb/Img/refreshdata1_92.png)

When you refresh data, Tableau Server and Tableau Cloud clear any cache and retrieve the latest information from the data source. If you're working with a complex view or a large data source, refreshing data can take a long time.

## Pause Automatic Updates

As you interact with a view, the server sometimes has to query the data source to update the view. To temporarily stop updates so that you can more quickly interact with a view, click on the pause icon on the toolbar.

![Data source refresh icon.](/tableau/next/en-gb/pro/desktop/en-gb/Img/pause1_92.png)

Click on the resume icon to again automatically query the data source as needed.

![Data source play icon.](/tableau/next/en-gb/pro/desktop/en-gb/Img/pause2_92.png)

## Stop long-running actions

When an interaction takes a long time to load, a dialog appears that allows you to stop the action. If you stop, the viz goes into a suspended state similar to pausing automatic updates.

After stopping an action, you can choose to:

- Cancel the action and return to the previous state. To do so, use the **Undo** button in the toolbar.
- Allow the action to finish. To do so, use the **Resume Auto Updates** button in the toolbar.
- Continue working but without the viz updating. The behaviour is the same as pausing automatic updates. When you're ready for the viz to update, use the **Resume Auto Updates** button in the toolbar.

When you do resume automatic updates, be aware it can take a while to complete the action.