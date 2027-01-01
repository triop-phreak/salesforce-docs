---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d76a6039bc25393b19e0c35504f92da2b7425aaf927a7039f5ea9f5e021cf0cc
title: Look Up a Data Graph Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_look_up_data_graph_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_look_up_data_graph_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba8b7ef4ab3a795c6dc3d8955bd23f3cfd74c7bee31ecc4b732bf6473d4cf28
description: Look up a record by the primary key of the primary object. That reads the JSON that Data 360 already wrote, which is the pattern data graphs are designed for and the most efficient way to query them.
products:
  - Data 360
release: "264"
---
# Look Up a Data Graph Record

Look up a record by the primary key of the primary object. That reads the JSON that Data 360 already wrote, which is the pattern data graphs are designed for and the most efficient way to query them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Lookup Results

The response is the primary record plus the related objects stored at the last write. Related nodes can be present, empty, or omitted, depending on the plan, the join, and how the data graph stays current. A data graph lookup returns a stored document. It isn't the same as running an ad hoc query across Data Model Objects, which is what live query mode does.

## Other Lookup Patterns

Data graphs also support other ways to find a record, including lookups by a field other than the primary key of the primary object, and live or federated reads. These cost more, and some aren't available on real-time data graphs. Use them when a primary-key lookup can't serve your application. For cost details, see [Billing Considerations for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&release=264.0.0&type=5 "Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.").