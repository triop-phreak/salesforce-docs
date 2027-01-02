---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e457c8da5c55bd6cdc69d9ff877b6dbe3801a2d090d35fe751a4dd942ead166
title: Record and Analyse Workbook Performance
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/perf_record_create_desktop.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/perf_record_create_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36178d147151200c0b8d8894a7b1be51d89da4500e3545119e8e55e6fa56561c
description: Record and analyze workbook performance in Tableau Desktop.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Record and Analyse Workbook Performance

Your workbook is done and you’re wondering if its performance is taking a little longer than it should. To find out what’s slowing it down, you can use a performance recording to evaluate your workbook. This is an especially good idea if you plan to share or publish the workbook.

The Performance Recording feature in Tableau records performance information about key events as you interact with a workbook. You can then view performance metrics in a workbook that Tableau creates to analyse and troubleshoot different events that are known to affect performance:

- Query execution
- Compiling query
- Geocoding
- Connections to data sources
- Layout computations
- Extract generation
- Blending data
- Server rendering (Tableau Server only)

Tableau support may ask that you create a performance workbook as they work with you to diagnose performance issues.

## Create a performance recording in Tableau Desktop

To start recording performance, follow this step:

Help > Settings and Performance > Start Performance Recording

To stop recording and view a temporary workbook containing results from the recording session, follow this step:

Help > Settings and Performance > Stop Performance Recording

You can now view the performance workbook and begin your analysis.

Click File \> Save to save the workbook to the location you choose. If you're sending the recording to Tableau Support, save this workbook as a packaged workbook (.twbx) file, and then send it.

## Interpret a performance recording workbook

A performance recording workbook contains two main dashboards: Performance Summary and Detailed Views. The Performance Summary dashboard provides a high-level overview of the most time-consuming events. The Detailed Views dashboard provides a lot more detail and is intended to be used by advanced users when building workbooks. The **Detailed Views** dashboard is only visible when the performance recording workbook is opened using Tableau Desktop.

## Performance Summary

The **Performance Summary** dashboard contains three views: **Timeline**, **Events** and **Query**.

### Timeline

The uppermost view in the performance summary recording dashboard shows the events that occurred during recording, arranged chronologically from left to right. The bottom axis shows elapsed time since Tableau started, in seconds.

In the Timeline view, the **Workbook**, **Dashboard** and **Worksheet** columns identify the context for events. The **Event** column identifies the nature of the event, and the final column shows each event’s duration and how it compares chronologically to other recorded events:

![Workbook performance timeline, showing events while recording timeline.](/tableau/current/en-gb/pro/desktop/en-gb/Img/PerformanceTimeline.png)

### Events

The middle view in a performance summary dashboard shows the events, sorted by duration (greatest to least). Events with longer durations can help you identify where to look first if you want to speed up your workbook.

![A horizontal bar chart displaying the duration of various events, arranged by time, with the lengthiest event positioned at the top.](/tableau/current/en-gb/pro/desktop/en-gb/Img/PerformanceEvents.png)

Different colours indicate different types of events. The range of events that can be recorded is:

- Computing layouts
    
    If layouts are taking too long, consider simplifying your workbook.
- Connecting to data source
    
    Slow connections could be due to network issues or issues with the database server.
- Compiling query
    
    This event captures the amount of time spent by Tableau in generating the queries. Long compile query times indicate that the queries generated are complex. The complexity may be due to too many filters, complex calculations or generally due to a complex workbook. Examples of complex calculations include, lengthy calculations, LOD calculations or nested calculations. Try simplifying the workbook, using action filters or moving calculations to the underlying database.
- Executing query
    
    - For live connections, if queries are taking too long, it could be because the underlying data structure isn’t optimised for Tableau. Consult your database server’s documentation. As an alternative, consider using an extract to speed performance.
    - For extracts, if queries are taking too long, review your use of filters. If you have a lot of filters, would a context filter make more sense? If you have a dashboard that uses filters, consider using action filters, which can help with performance.
- Generating extract
    
    To speed up extract generation, consider only importing some data from the original data source. For example, you can filter on specific data fields, or create a sample based on a specified number of rows or percentage of the data.
- Geocoding
    
    To speed up geocoding performance, try using less data or filtering out data.
- Blending data
    
    To speed up data blending, try using less data or filtering out data.
- Server rendering
    
    You can speed up server rendering by running additional VizQL Server processes on additional machines.

### Query

**Note**: Beginning in Tableau Desktop version 2024.2.x, performance recordings from a workbook connected to a published data source in Tableau Cloud do not include the `Executing query` event. This is replaced by `executeQueries` and is by design.

If you click on an **Executing Query** event in either the **Timeline** or **Events** section of a performance summary dashboard, the text for that query is displayed in the Query section.

If you are connected to a published data source, the query text is displayed in XML. If you are connected to the data source directly, the query is displayed in SQL like shown below:

![SQL query for selecting state data.](/tableau/current/en-gb/pro/desktop/en-gb/Img/PerformanceQuery.png)

If it makes sense, you can use the query text to work with your database team on optimising at the database level. Sometimes the query is truncated and you’ll need to look in the Tableau log to find the full query. Most database servers can give you advice about how to optimise a query by adding indexes or other techniques. See your database server documentation for details.

Sometimes for efficiency, Tableau combines multiple queries into a single query against the data. In this case, you may see an Executing Query event for the Null worksheet and zero queries being executed for your named worksheets.

## Detailed Timeline

This view is the detailed version of the **Timeline** view that shows all events and separating individual items that were grouped in the **Timeline** view. It is intended to be used by advanced users during workbook designs.

## Detailed Views

The **Detailed Views** dashboard contains **Depth**, **Exclusive CPU**, **Inclusive CPU** and **Elapsed Time** views.

### Depth

The **Depth** view is the uppermost view in the **Detailed Views** dashboard and provides insight into what happens when a request is made. This view is the most useful when filtered to a single user request. Examples of user requests are: loading a view, selecting a mark or changing a filter.

![A chart displaying activities by depth and commencement time.](/tableau/current/en-gb/pro/desktop/en-gb/Img/performance-depth.png)

Each bar on the depth view represents a single activity. An activity is a unit of work that is done as part of processing a user request. A single user request results in multiple activities. The length of each bar on the depth view is proportional to the elapsed time for the activity that the bar represents.

High level activities appear at the top of the view. Activities lower down are child activities generated by high level activities.

Hovering over each bar provides additional details about the activity and also highlights the corresponding row in the **CPU** and **Elapsed Time** view described in the next section.

In order to narrow down on what parts of the request took the most time, investigate long running activities at the highest levels.

### CPU and Elapsed Time

The **CPU** and **Elapsed Time** views appear lowermost in the **Detailed Views** dashboard. You can toggle between **Exclusive CPU**, **Inclusive CPU** and **Elapsed Time** views by clicking on the radio buttons.

![A menu with three options: Exclusive CPU, Inclusive CPU and Elapsed Time. Each option is accompanied by a description of its use.](/tableau/current/en-gb/pro/desktop/en-gb/Img/performance-cpu-elaspsedTime.png)

While the **Depth** view can help in quick visual identification of long running activities, it may not necessarily highlight activities that happen multiple times with each instance taking a small amount of time. The **Exclusive CPU**, **Inclusive CPU** and the **Elapsed Time** views provide aggregate statistics for each activity. The number of times an activity took place is shown in the **Count** column and the total amount of time taken by a single activity is shown using the bar chart.