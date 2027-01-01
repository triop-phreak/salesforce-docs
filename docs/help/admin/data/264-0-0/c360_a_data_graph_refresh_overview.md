---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b037117d7c3e809b38d081014ce0748d6339454b8e4dd834b34888c84670600
title: Data Graph Refresh Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_refresh_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5151e3adca48d4099c06b56a9e8acb984c83255b03e4804aaaa8213cd22e994f
description: "Choose the write path that keeps your data graph current: streaming, an incremental or full rebuild schedule, or a real-time overlay."
products:
  - Data 360
release: "264"
---
# Data Graph Refresh Overview

Choose the write path that keeps your data graph current: streaming, an incremental or full rebuild schedule, or a real-time overlay.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

A data graph stays current through the write path that you choose when you create it. A standard data graph stays current through streaming, an incremental schedule, or a full rebuild schedule. A real-time data graph combines a real-time overlay with a background lakehouse graph. These topics describe what each path writes, when changes appear, and how to confirm them.

- **[Data Graph Refresh Process](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_process.htm&release=264.0.0&type=5)**  
    Refresh writes data into a data graph. Learn what each write path writes, when new records and deletes appear, and why temporary differences occur.
- **[Schedule a Refresh for a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_a_data_graph.htm&release=264.0.0&type=5)**  
    Set a refresh interval that matches how often your data changes and how fresh you need it to be.
- **[Refresh a Data Graph Manually](https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_a_data_graph_manually.htm&release=264.0.0&type=5)**  
    **Refresh Now** runs a full rebuild on demand, so you can catch up on changes without waiting for the next scheduled run.
- **[Data Graph Refresh History](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_history.htm&release=264.0.0&type=5)**  
    Use Refresh History to see a list of recent refresh events associated with a specific data graph. Refresh information varies based on the refresh schedule selected for the data graph. The refresh history tab includes the most recent refresh runs.
- **[Segment Membership and Calculated Insights in a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_calculated_insights_dg.htm&release=264.0.0&type=5)**  
    To bring a single result or membership value into each primary record, add a calculated insight or segment membership object to a data graph.
- **[Related Object Updates](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_related_object_updates.htm&release=264.0.0&type=5)**  
    Each related object joins your data graph as a child record, a shared lookup, or a peer match. The relationship type determines how and when the object updates.