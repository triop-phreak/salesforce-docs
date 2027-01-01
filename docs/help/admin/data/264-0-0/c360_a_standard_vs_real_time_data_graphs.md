---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 092f120000b5060d42a1faea42a57a12ec6cec6776bedcfd7d81c24ddc78f47e
title: Standard vs. Real-Time Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_standard_vs_real_time_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_standard_vs_real_time_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66dbc1380945815670ee2c840bca18b0bca737f89c268de078e3ca07eb4e612
description: Choose the type that matches how fresh your data needs to be and how your objects relate. You make this choice when you create the data graph, and the type and its refresh mechanism stay with that data graph. If your needs change, create a new data graph with the type that fits.
products:
  - Data 360
release: "264"
---
# Standard vs. Real-Time Data Graphs

Choose the type that matches how fresh your data needs to be and how your objects relate. You make this choice when you create the data graph, and the type and its refresh mechanism stay with that data graph. If your needs change, create a new data graph with the type that fits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Data Graph Refresh Behavior

A standard data graph is a lakehouse data graph. When you create it, you choose how it stays current: streaming, an incremental schedule (30 minutes or 1 hour), or a full rebuild schedule (4 hours, daily, weekly, or monthly). Streaming is an update option for standard data graphs. It isn't a separate data graph type. Real-time data graphs are a different type, and they update in milliseconds for Web SDK, Ingest API, and CRM. A standard data graph on a full rebuild schedule supports every relationship type.

A real-time data graph combines a real-time overlay with a background lakehouse data graph, and billing covers both. The background data graph is part of the real-time data graph, so you don't create it separately.

- The overlay updates in milliseconds for Web SDK, Ingest API, and CRM.
- The background data graph refreshes on a fixed 30-minute cadence, runs a daily full rebuild, and picks up changes from all other sources.
- Real-time data graphs are built around a primary record and its child records (1:1 and 1:N relationships).

## Data Graph Selection Criteria

  
| Use Case | Solution | Result |
| --- | --- | --- |
| Sub-second updates from Web SDK, Ingest API, or CRM | Real-time | The overlay updates in milliseconds. The 30-minute background graph picks up changes from all other sources. |
| CRM as your only near-real-time source | Streaming or real-time | CRM sends the same change data to both types, so the order of processing the change remains similar. |
| Event-driven updates, or related records that arrive before their parent | Standard, with streaming | Streaming holds an early related record and applies it when the parent arrives. |
| Minutes-to-hours freshness from Data 360 objects, on a schedule | Standard, with an incremental schedule (30 minutes or 1 hour) or a full rebuild schedule (4 hours, daily, weekly, or monthly) | The schedule you choose determines how data is written to the data graph. An incremental schedule also runs a daily full rebuild, which applies deletes, shared lookups, and peer matches. |
| Shared lookups, such as Product or Household, that stay current on every run | Standard, with a full rebuild schedule | Every scheduled full rebuild applies shared lookups. |
| Peer matches (matching foreign keys) | Standard, with a full rebuild schedule | Every scheduled full rebuild applies peer matches. |