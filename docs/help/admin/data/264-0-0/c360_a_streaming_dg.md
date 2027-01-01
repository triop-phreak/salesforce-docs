---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1df7caf5fa3835ab3191a97f1b303e26e4e561a95325256062b270a37a161e15
title: Streaming Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 758423403e135cffd7ef77f0b6bd07e7fd179b3ef089ec40ad1ab1362fc7247d
description: Use streaming data graphs to automatically refresh your data when underlying data changes. Streaming refresh reduces latency, removes the need for scheduling, and provides more predictable refresh behavior.
products:
  - Data 360
release: "264"
---
# Streaming Data Graphs

Use streaming data graphs to automatically refresh your data when underlying data changes. Streaming refresh reduces latency, removes the need for scheduling, and provides more predictable refresh behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Use a streaming standard data graph to refresh your data automatically when underlying data changes. Streaming reduces latency, removes the need for a schedule, and gives you more predictable refresh behavior. A streaming data graph reflects changes within minutes. For sub-second latency from supported sources, use a real-time data graph.

_Available in all editions supported by Data 360. Requires the Data Cloud Architect permission set._

## Streaming Data Graph Behavior

A streaming data graph is one event-driven path with no scheduled rebuild layer. Each matching event upserts the primary key that it belongs to, and related child records attach when their parent exists. Delete events on the stream are applied as they arrive.

When a related record arrives before its parent, streaming holds the event and applies it when the parent arrives. Choose streaming when related records can arrive in any order, including a new parent and its new children in the same batch.

## Streaming Data Graph Contents

- Primary records and their child records (1:1 and 1:N relationships).
- Calculated insights and segment membership as direct children of the primary object.
- Change events from ingested sources and from federated sources that have acceleration turned on.
- Change events from the objects that participate in the data graph, including CRM data when CRM is your only near-real-time source. CRM sends the same change data to streaming and to real-time, so streaming gives you a similar freshness band without the real-time overlay meters.

## Use Federated Data in a Streaming Data Graph

Streaming data graphs support federated data sources when acceleration is turned on for the data stream. Acceleration retrieves data from the federated source and stores it in a data lake object. That data lake object generates the change events that the streaming data graph listens for. The data graph processes these events in micro-batches, so changes typically appear within a few minutes.

To use a federated source in a streaming data graph, turn on acceleration when you create the data stream, or edit the data stream to turn it on. For details, see [Caching or Acceleration in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&release=264.0.0&type=5 "Caching retrieves data from the external source and temporarily stores it in a data lake object in Data 360. When you enable acceleration while creating a data stream, you turn on caching. We recommend caching when accessing large data sets or when data changes frequently. You can refresh the cached data at your preferred frequency.").

## Set Up a Streaming Data Graph

- Choose streaming when you schedule the data graph. Streaming is validated when you click Save and Build, and it works with data graphs that have child relationships and no filter conditions.
- Streaming and scheduled refresh use different write paths, so you choose one at creation. To use a different refresh type later, create a new data graph.
- Run Refresh Now, when it's available, for a manual full rebuild that catches up on anything the stream didn't apply. This is in cases where incremental edits are made to an existing streaming data graph.
- Streaming is billed on the volume of updates processed, with no daily full refresh, so it can lower cost when the incoming update volume is small relative to the total number of records. Place objects that change often close to the primary object. Each change event counts one processed row per level of depth. See Billing Considerations for Data Graphs.

#### See Also

- [_Salesforce Help_: Billing Considerations for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&release=264.0.0&type=5 "Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.")