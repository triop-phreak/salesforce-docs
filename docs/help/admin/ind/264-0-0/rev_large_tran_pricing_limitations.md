---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 929d5804e69358bf71b0d7ecc3aca099048d66bd7876f0a32c0421f9ab79eeda
title: Pricing Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_pricing_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_pricing_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56bb67fb3602196fd3fa6f18ef0d8349397ee1a1e0e6de3c7c6e0b1cc9f8c5d
description: Review pricing limitations for Large Transactions, including Headless Pricing API, decision tables, and when delta pricing doesn’t improve performance.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Limitations

Review pricing limitations for Large Transactions, including Headless Pricing API, decision tables, and when delta pricing doesn’t improve performance.

- Direct Headless Pricing API calls aren't supported for Large Transactions. Ensure you invoke pricing operations through Transaction Management on quotes or orders.
- For pricing and discount rule lookups, use only the Advanced decision table type. Standard decision tables aren't supported.
- Real-time access for SOQL queries on decision tables isn't supported. Queries must rely on standard cached data.
- Delta pricing mode provides performance gains only when line-item changes are isolated. If a change affects other lines through Aggregate Price, Price Propagation, or Discount Distribution Service (DDS), performance reverts to Full Pricing speeds. Aggregate Price, Price Propagation, and DDS are functionally supported; this limitation applies only to Delta mode performance gains.