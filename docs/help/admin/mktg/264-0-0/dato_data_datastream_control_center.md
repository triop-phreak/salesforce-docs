---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ad27fc825a99d1906be47e30c738d8a299628215cb73e1f035cf40399f2844f
title: Data Stream Control Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_datastream_control_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_datastream_control_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe99da744c5c071c9be324ae2a89c486082bd345b4269ed4f441f27fb5641512
description: The Data Stream Control Center is a dashboard that centralizes data stream management into a single view. You can assess stream status, evaluate data quality, and identify ingestion issues. Get actionable insights for improved data hygiene and row management. The Data Stream Control Center is automatically filtered to show data for Today. To view the Data Stream Control Center dashboard, in the Connect & Mix tab, expand the Control Center tab.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream Control Center

The Data Stream Control Center is a dashboard that centralizes data stream management into a single view. You can assess stream status, evaluate data quality, and identify ingestion issues. Get actionable insights for improved data hygiene and row management. The Data Stream Control Center is automatically filtered to show data for Today. To view the Data Stream Control Center dashboard, in the Connect & Mix tab, expand the Control Center tab.

1. **Enabled Data Streams by Status:** View the total number of data streams processed in the past 24 hours, broken down by status.
    1. Standby—no retrieval method or scheduled hour to run.
    2. In Progress—data streams currently being processed.
    3. Successful—data streams that processed successfully.
    4. Failed—data streams that were unable to process.
2. **Row Usage:** View a breakdown of the rows in your workspace.
    1. Added—total number of rows added to a workspace today.
    2. Used—number of rows in use in the workspace.
3. **Insights:** When new insights are available, the Insights button is blue. There are several types of insights, for example:
    1. Disabled Data Streams—a data stream was disabled by the platform in the past three days.
    2. The size or number of rows in this file is close to exceeding the permitted size—oversized files will fail to process.
    3. Data streams that didn’t retrieve new files—After seven days of processing this stream, the stream didn’t retrieve or receive new files for two consecutive days.
4. **Enabled Data Stream Status by Source:** Quickly view all the connected data sources in the workspace and their processing status over the past 24 hours.
    1. Standby—no retrieval method or scheduled hour to run.
    2. In Progress—data streams currently being processed.
    3. Successful—data streams that processed successfully.
    4. Failed—data streams that were unable to process.
5. **Data Streams Scheduled to Process Heat Map:** The heat map displays the number of data streams scheduled to run or that have run, broken down by hour. The data displayed is for the past 24 hours. Only data streams with a scheduling hour appear in the heat map table.
    
    ![image showing control center widgets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_stream_control_center.png)
6. **Failed Data Streams by Day:** Data filtered on statistics processed in the last seven days (including today). Hovering over each day shows the total number of data streams that failed. You can filter the widget based on the data source. To see additional information, hover over the bar chart.
    1. View Error type—click to show the total number of data streams grouped by error type for this day.
    2. View in Data Stream List—click to redirect to the data stream list. The list is filtered on the data streams that failed on this specific day.
7. **Usage Forecast:** The number of rows added to your workspace over the last six months and a row usage forecast for the next three months.
    
    ![image showing control center widgets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_control_center_second.png)