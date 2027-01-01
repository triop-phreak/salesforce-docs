---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f45f0122a999308f875586cd2634c529ff2b468f543b49f8d0af7eb1b6f87c0
title: Related Object Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dg_related_object_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dg_related_object_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05fa5298340cf499ccb406cdf4eb8347a029afd9a0949456ed1b3d2c12c043ae
description: Each related object joins your data graph as a child record, a shared lookup, or a peer match. The relationship type determines how and when the object updates.
products:
  - Data 360
release: "264"
---
# Related Object Updates

Each related object joins your data graph as a child record, a shared lookup, or a peer match. The relationship type determines how and when the object updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Each related object joins your data graph as one of three relationship types: a child record, a shared lookup, or a peer match. The relationship type that you select in the object selection dialog determines how the object updates, and each write path updates relationships on its own schedule.

If the primary record is correct but a related node is empty or out of date, verify the relationship type. The joining keys appear in parentheses next to each object in the selection dialog and indicate whether the object is a child (1:1 or 1:N), a shared lookup (N:1), or a peer match (N:N).

## Relationship Updates by Write Path

This table describes the update schedules for data graph relationships across write paths.

    
| Relationship | Real-Time Data Graph | Standard & Streaming Data Graph | Standard, Incremental (30 Minutes or 1 Hour) | Standard & Full Rebuild |
| --- | --- | --- | --- | --- |
| Child record (1:1 or 1:N) | Overlay attaches the child when the parent is in the overlay. Lakehouse children follow the 30-minute background write. | Attaches when the parent exists. A child that arrives first is applied when the parent arrives. | Next incremental write, when the parent is in the data graph. | Every scheduled run. |
| Shared lookup (N:1) | Not added by the builder. Uses child relationships. | Not added by the builder. Uses child relationships. | Daily full rebuild or **Refresh Now**. | Every scheduled run. |
| Peer match (N:N) | Uses child relationships. | Uses child relationships. | Daily full rebuild or **Refresh Now**. | Every scheduled run. |
| Calculated insight or segment membership | Merges into the real-time session from the background graph. | Processed as a set of changes when the segment publishes. | Processed at the segment publish cadence. | Next full run after the segment publishes. |

## Child Records (1:N)

Many related records belong to one primary record, such as orders for a person or line items for an order. When the parent is already in the data graph, the next write or event attaches the child.

- Real-time: A child from a real-time source attaches in the overlay when its parent is in the overlay. When the parent isn't in the overlay and Data 360 can see how the child relates to the primary object, Data 360 creates an empty parent and attaches the child to it. Children from the lakehouse follow the 30-minute background write.
- Standard, streaming: The child event attaches when the parent exists. When the parent arrives later, replay attaches the child.
- Standard, incremental: The next incremental write attaches the child when the parent is already in the data graph. The daily full rebuild attaches children that arrived first.
- Standard, full rebuild: Each run attaches the children that exist when the run starts.

## Shared Lookups (N:1)

Many primary records point at the same related record, such as Sales Order Products that point at one Product, or Person Accounts that point at one Household. A shared lookup isn't a child of the primary record, so full rebuilds apply it.

- Standard, full rebuild: Applied on every scheduled run. Choose this schedule when the lookup values need to stay current at that cadence.
- Standard, incremental: Applied by the daily full rebuild or Refresh Now, even when Last Run Status shows Success for the incremental writes in between.
- Real-time and standard streaming: These data graphs are built on child records, so the builder doesn't add shared lookups. For lookup values that must stay current between full rebuilds, use a standard full rebuild schedule.

## Peer Matches (N:N)

Two objects relate through matching foreign keys that aren't a parent key. Peer matches are applied by full rebuilds on standard data graphs.

- Standard, full rebuild: Updated on each scheduled run.
- Standard, incremental: In the plan, and applied by the daily full rebuild or Refresh Now.
- Real-time and standard streaming: Use child relationships on these data graphs.

Confirm that the join in parentheses is the join you intend. A peer match on the wrong keys produces an empty JSON node that can look like a refresh issue.

## Child Records That Arrive Before Their Parent

When a child arrives before its parent, each write path handles it in its own way.

- Standard, streaming: Holds the event and applies it when the parent arrives.
- Standard, incremental: The next full rebuild attaches the child when both records exist. To attach it sooner, ingest the child again after the parent is in the data graph.
- Standard, full rebuild: If both records exist when the run starts, they join. If the child arrived in an earlier run, the next run attaches it.
- Real-time: The overlay attaches the child when the parent is in it, creates an empty parent when it can see the path to the primary object, and otherwise waits for you to ingest the child again after the parent exists.

## Parent and Child Records in the Same Batch

- Standard, streaming: Resolves a new parent with its new children, and an existing parent with new children, in the same batch.
- Standard, full rebuild: If all records exist in the objects when the run starts, they join.
- Standard, incremental and the real-time background graph: A same-batch parent and children resolve up to three levels deep. Send the parent first, then the deeper children, for levels beyond that.
- Real-time overlay: For a new parent with new children, send the parent first and then the children, so each child finds its parent.

For example, when a new individual named Jake, an order, and a toothpaste order item arrive together, a full rebuild and streaming join all three. For the other paths, send Jake first, then the order, then the order item.

- **[Empty Related Nodes](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_empty_related_nodes.htm&release=264.0.0&type=5)**  
    The data graph tree shows your plan, and a node is empty until a write stores data for it.