---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6979aa29086c74ed7c71943429975ced45406d65918e45e92b1d9d3c67e9e206
title: Make Visualisations Faster
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/perf_visualization.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/perf_visualization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0bf9c4e61d2018b62d4f7c9915b7870f91e47d32cb70d0c67dd19bc67445842
description: Make visualizations faster by reducing scope, filters, and marks.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Make Visualisations Faster

You’ve put in a lot of work to make your visualisation – view, dashboard or story – make a point or tell a story. You don’t want to lose your audience while you wait for the visualisation to load. By following the guidelines in this topic, you can improve the speed of your visualisations.

## Reduce the scope

Whether you’re creating a view, dashboard or story, it’s tempting to pack a lot of information into your visualisation because it’s so easy to add more fields and calculations to the view and more sheets to the workbook. But the result can be that the visualisation becomes slower and slower to render.

Remember that each worksheet runs one or more queries against the data, so the more sheets, the longer it takes to render the visualisation.

Take advantage of the fact that Tableau is designed to deliver interactive visualisations to your users, and spread the data out across multiple visualisations, if you can. Be strategic when designing your visualisation – the fewer sheets and data sources, the faster your visualisation will perform.

## Limit the number of filters you show in the view

Filters that you show in your view (formerly called quick filters) are a very powerful feature of Tableau that you can use to create rich, interactive visualisations for your users. See the filters highlighted on the right in the following screenshot:

![Selected values filter.](/tableau/next/en-gb/pro/desktop/en-gb/Img/perf_interactive_filters.png)

When you add an interactive filter to a view, each filter in the view requires a query in order to populate the options. If you add a lot of interactive filters to your dashboard, it can cause the dashboard to take a long time to render.

Also, when you use “show relevant values” on a filter, it requires a query to update the shown values each time other filters are changed. Use this feature sparingly.

## Reduce the number of marks on the view

While there is no hard and fast rule on what defines “too many marks”, be aware that more marks means that more processing power and memory is required to render them. You can find the number of marks by looking at the lower left of the Tableau Desktop window in the status bar. Watch out for large crosstabs and for maps with complex custom polygons. Keep in mind that too many data points on a view can also reduce the visual analytics value by causing information overload.

To avoid this problem, compile related views and connect them with action filters so that you can go from an overview to a more granular view as you explore the data. Make sure that you remove any unneeded dimensions from the Detail shelf. You can also try displaying your data in different types of views to see what’s most effective.

## Zoom without filtering

When users zoom in on a visualisation with a large number of marks, Tableau doesn’t filter out the marks you can’t see. What changes is the view of the data, not the total number of marks. If you only need a subset of the data, filter out the data you don’t need.