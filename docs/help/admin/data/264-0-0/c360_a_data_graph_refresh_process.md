---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3320dd5ac491b7908c5f41a6df1001a264984a852b4735b4512f2c1b0134380d
title: Data Graph Refresh Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_refresh_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 365a60fd4f81b991cf1389f2f307f62245da7d00db576aaa996d1e8ac70c8274
description: Refresh writes data into a data graph. Learn what each write path writes, when new records and deletes appear, and why temporary differences occur.
products:
  - Data 360
release: "264"
---
# Data Graph Refresh Process

Refresh writes data into a data graph. Learn what each write path writes, when new records and deletes appear, and why temporary differences occur.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Refresh is the process that writes data into a data graph. You choose standard or real-time when you create the data graph. For a standard data graph, you also choose how it stays current: streaming, an incremental schedule, or a full rebuild schedule. Knowing which path your data graph uses tells you when a change appears in the JSON.

You set a refresh schedule when you first create a data graph, and you can update it later from the data graph's properties. You can access data from the data graph while a refresh is in progress, and you can refresh manually at any time with **Refresh Now**. In the list view, the **Schedule** column shows the current interval, and **Last Refreshed On** shows the time of the most recent refresh. To change a schedule, next to the data graph, select **Schedule**, choose a new interval, and save. While a refresh runs, the data graph shows a processing status.

## Data Written by Each Write Path

- Standard, full rebuild: Re-reads all participating objects and rebuilds the JSON as of that run. Every scheduled run is a full rebuild, with no extra daily job.
- Standard, incremental (30 minutes or 1 hour): Applies the new and updated records that the incremental path supports on each scheduled run. Data 360 also runs one daily full rebuild that catches up deletes, shared lookups, and peer matches.
- Standard, streaming: Applies change events as they arrive. Streaming is event-driven, so accuracy follows the events that the stream applies, and a manual full rebuild is available when you want to catch up.
- Real-time: Applies overlay events for Web SDK and Ingest API in milliseconds. A background lakehouse graph runs on a fixed 30-minute cadence with a daily full rebuild and picks up changes from all other sources.

If you're not sure which path your data graph uses, see Choosing Standard or Real-Time.

## Successful Refresh Results

Last Run Status is separate from Status. Status tells you whether the data graph can be queried. Last Run Status tells you whether the most recent write finished. Success means that write finished, so check what that write applies before you conclude that a related value is current.

- Real-time: Success means the overlay applied or the background lakehouse write finished. The overlay listens to Web SDK, Ingest API, and CRM, and batch objects merge into a real-time session on their own timing.
- Standard, streaming: Success means the streaming transform applied the events it received. A related record whose parent hadn't arrived is applied when the parent arrives.
- Standard, incremental: Success means the incremental write finished. Shared lookups, peer matches, and deletes are applied by the daily full rebuild or Refresh Now.
- Standard, full rebuild: Success means the full rebuild finished. The output matches the participating objects as of that run.

The data graph tree in the builder shows your plan. The JSON shows what the last write stored. If Last Run Status is Success and a shared lookup or peer match looks out of date, the write didn't apply that relationship, and a full rebuild applies it.

## Refresh Now Behavior

Refresh Now is an on-demand full rebuild of the lakehouse graph. Use it to catch up on demand, and rely on your schedule or stream for everyday freshness. Because it's a full rebuild, it consumes full-rebuild credits. To start one, see [Refresh a Data Graph Manually](https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_a_data_graph_manually.htm&release=264.0.0&type=5 "Refresh Now runs a full rebuild on demand, so you can catch up on changes without waiting for the next scheduled run.").

- Real-time: Rebuilds the background 30-minute lakehouse graph. An active real-time session continues as is, and batch objects, including standard segment membership, appear when they merge into the session.
- Standard, streaming: When Refresh Now is available, it runs a full rebuild as a manual catch-up. New events continue to appear from the stream without it.
- Standard, incremental: Picks up the shared lookups, peer matches, and deletes that the incremental writes leave for the daily full rebuild.
- Standard, full rebuild: Runs the same work as a scheduled run, billed as a full rebuild.

## Timing of New and Updated Records

New and updated primary-object records appear on the next write that applies them. Related objects follow their own rules. See Related Object Updates.

- Real-time: Records from Web SDK, Ingest API, or CRM appear in the overlay in milliseconds, plus connector latency. Records from other sources appear on the next 30-minute background write. When a real-time session is active, the background changes merge into that session.
- Standard, streaming: The next event for that primary key. The stream upserts on the primary key.
- Standard, incremental: The next 30-minute or 1-hour incremental write.
- Standard, full rebuild: The next scheduled full rebuild, or Refresh Now.

## Timing of Deletes

Data graph writes apply new and changed records on every write, and each path applies deletes at a defined point.

- Real-time: The overlay follows real-time delete events for the sources it listens to. The lakehouse layer applies deletes at the daily full rebuild. Until then, a visitor who starts a new session can see a record that you deleted, because the session reads the lakehouse layer. To keep deleted records out between daily rebuilds, delete them at the source and run Refresh Now.
- Standard, streaming: Delete events on the stream are applied as they arrive. To catch up on a delete that the stream didn't apply, run a manual full rebuild.
- Standard, incremental: Deletes are applied by the daily full rebuild or Refresh Now.
- Standard, full rebuild: Deletes are applied on every scheduled run.

## Join Key Handling During Refresh

During refresh, an empty string on a text join key is treated like a null value. This keeps rows from matching each other when upstream processes store missing values as empty strings. Whitespace values are treated as real keys and continue to match. See [Empty String Values in Joins](https://help.salesforce.com/s/articleView?id=data.c360_a_limit_child_records_data_graph.htm&release=264.0.0&type=5 "Filter records and optimize query performance by defining conditions and sort-and-limit settings on related data model objects (DMOs). When you add an engagement category DMO to a data graph, Data 360 applies a recency filter by default. The data graph includes the most recent records for each parent record based on whichever limit is reached first: the record count or the lookback period.").

- **[Data Drift in High-Frequency Data Graph Refreshes](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_data_drift.htm&release=264.0.0&type=5)**  
    When you refresh a data graph incrementally, the data graph can briefly differ from the source until the full rebuild reconciles them. We also refer to this as data drift.