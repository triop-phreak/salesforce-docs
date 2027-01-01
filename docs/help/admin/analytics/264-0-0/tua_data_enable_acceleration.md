---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9764d204bd1bd7339c94e10afbad5667ac290b888520ed67bcf720a41f54f3ce
title: Turn on Acceleration for Data Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_enable_acceleration.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_enable_acceleration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7359929f960f46564677d529b5376f6a1f27e79335d2d3d95bbd1956a23398fa
description: Data acceleration improves query performance by temporarily caching data in Data 360. Acceleration is off by default when you add an external database connection. You can turn it on by selecting Full Refresh or Incremental Refresh.
products:
  - Tableau Next
release: "264"
---
# Turn on Acceleration for Data Connections

Data acceleration improves query performance by temporarily caching data in Data 360. Acceleration is off by default when you add an external database connection. You can turn it on by selecting Full Refresh or Incremental Refresh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

When you turn on acceleration while creating an external database connection, you turn on caching. Caching prevents the risk of potential timeouts or at run time latencies while accessing data from an external source.

You can incrementally refresh your data as frequently as every 15 minutes. An incremental refresh updates the cached data with data that's been added or changed since the last refresh, but it doesn’t update deleted data. If the refresh frequency is 24 hours or more, you can then select the time and day.

You can also retrieve data in full refresh mode. If you opt for a full refresh, during each refresh cycle, all the existing cached data is deleted and replaced with the new dataset. To keep your data current and in sync with your data source, perform a full refresh at regular intervals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Enabling acceleration might impact the consumption of credits used for billing.

## Turn on Data Acceleration

1. Open an existing Data Connection in your workspace and select the source data you want to update.
2. Click **Create Data Lake Object**.
3. Click **Edit** under the Accelerate Data section to turn on acceleration.
    
    ![Enabling acceleration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_enable_acceleration.png)
4. Configure your cache refresh method:
    
    1. For a Full Refresh: Select this option and use the Frequency menu to select how often the data updates.
    2. For an Incremental Refresh: Select this option, then select a date field in the Record Modified Field and set your preferred frequency.
    
    ![Enabling a full refresh.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_enable_acceleration_2.png)
5. Click **Refresh data now** to start the acceleration process.
6. Click **Update Acceleration** to save your changes.