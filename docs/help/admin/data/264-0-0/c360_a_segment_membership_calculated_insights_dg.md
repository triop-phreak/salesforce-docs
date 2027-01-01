---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7122a41766bbb5782ca7fce6f53113590594be2444118c85bc350f44a34a08e3
title: Segment Membership and Calculated Insights in a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segment_membership_calculated_insights_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_calculated_insights_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 480fa05698792f4901a8182cdfad8d7eae0d824e3a1d1a13b518b78897d04394
description: To bring a single result or membership value into each primary record, add a calculated insight or segment membership object to a data graph.
products:
  - Data 360
release: "264"
---
# Segment Membership and Calculated Insights in a Data Graph

To bring a single result or membership value into each primary record, add a calculated insight or segment membership object to a data graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Calculated Insight and Segment Membership Placement

Add the object as a direct child of the primary object. Position the object as the last element on its branch. Because a calculated insight or segment membership object supplies a single result or value, it doesn't support child objects.

The same placement rules apply to real-time calculated insights.

## Segment Membership Timing

Standard segments run in batches and use a full refresh. As a result, membership updates appear in the data graph after the segment publishes and the data graph write path processes the membership object.

- Real-time: Membership appears after the background lakehouse result merges into the real-time session. Updates follow the session merge or session time-to-live (TTL), so membership doesn't change immediately upon segment publication or after selecting Refresh Now.
- Standard, streaming: The data graph processes the segment's full refresh as a single set of changes.
- Standard, incremental: Publishing the segment initiates streaming transformations at the segment's cadence. A Digital Wallet line indicating a 4-hour cadence typically reflects the segment's publish schedule.
- Standard, full rebuild: Membership updates during the next full run after the segment publishes.

## Cost Considerations

Each data graph that includes a membership object processes that object. To optimize resource consumption, add membership objects only to the data graphs that require them.