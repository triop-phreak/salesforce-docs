---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17350119220a1dd3148f73eb8139443fdb56ebb78db02106288039b81169bece
title: Sequential Filters in Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sequential_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sequential_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8efd0149ab2340bf51981368a9b89d59ac6fe0ab8537114283279ca1a6475dce
description: Use sequential filters to qualify individuals based on the order and timing of their engagement events. Use them when event order or the time between events changes who belongs in a segment.
products:
  - Data 360
release: "264"
---
# Sequential Filters in Segmentation

Use sequential filters to qualify individuals based on the order and timing of their engagement events. Use them when event order or the time between events changes who belongs in a segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## What Sequential Filters Do

Standard AND/OR filters can identify individuals who performed events, but they treat those events as independent facts. A sequential filter creates an ordered series of event steps. Each step filters an engagement data model object (DMO), and a connector defines the relationship between adjacent steps.

For example, you can qualify individuals who clicked an email and then placed a completed order within two days. You can also use a negative relationship to identify individuals who performed one event but didn't perform another event during the configured time window.

## How Event Sequences Work

Use **Then** when the next event must occur after the preceding event. Use **Then Not** when an individual performs the prior step but doesn't perform the next step within the configured time window.

For each connector, choose one of these time modes:

- **Within X** requires the next event to occur within the specified time after the preceding event.
- **After X but Within Y** requires the next event to occur no sooner than X and no later than Y after the preceding event.

Each sequence step displays a read-only timestamp anchor. Data 360 automatically resolves this anchor to the event timestamp for the engagement DMO. The connector measures its time window from the preceding step's anchor to the next step's anchor.

## Requirements and Limits

- You can enable sequencing only for a container based on an engagement DMO.
- A sequence requires at least two steps and supports up to four steps.
- A step supports up to five attribute filters.
- A segment supports one sequence container. You can add aggregation containers alongside it.
- Each connector window can't exceed 30 days. The combined duration from the first event to the last event can't exceed 90 days.
- The sequential-filter lookback is system-set to 90 days and isn't editable.
- Sequential filters run in batch segmentation. They don't provide real-time or streaming qualification.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Enabling sequencing is permanent for a container. To return to aggregation filtering, delete the sequence container and add a new aggregation container.

## When to Use Sequential Filters

Use sequential filters for journeys in which order and timing are meaningful. For example, model a customer who views a product and then completes a purchase, or a customer who adds an item to a cart and then doesn't complete checkout during a selected time window.

- **[Build a Segment Based on a Sequence of Events](https://help.salesforce.com/s/articleView?id=data.c360_a_build_sequential_segment.htm&release=264.0.0&type=5)**  
    Build a segment that qualifies individuals when engagement events occur in a specified order and within configured time windows.