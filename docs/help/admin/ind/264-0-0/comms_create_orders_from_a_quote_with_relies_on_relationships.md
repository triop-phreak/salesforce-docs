---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805468bbce83b74095d2de81653139ec0b036eee6c5eb7afef1cee7290bd7346
title: Create Orders from a Quote with Relies On Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_orders_from_a_quote_with_relies_on_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_orders_from_a_quote_with_relies_on_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c61ebdc338ce785ea66baf51b58be32cc2c547d5f4719f93a636da72d803778
description: Convert a quote that has Relies On relationships into one or more orders while keeping each source product together with the related products it depends on.
products:
  - Media Cloud
release: "264"
---
# Create Orders from a Quote with Relies On Relationships

Convert a quote that has Relies On relationships into one or more orders while keeping each source product together with the related products it depends on.

When a quote includes linked line items, you create orders in one of two ways: as a single order, or as separate orders based on related products. Other order-splitting options aren't available for these quotes.

1. Open the quote, and then start order creation.
2. Choose how to create orders.
    - To keep all line items in one order, select **Create Single Order**. The Relies On relationships from the quote are retained as they are.
    - To split line items into separate orders by their related products, select **Create Orders By Relies On Relationships**.
3. Confirm the order creation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Salesforce keeps each source product together with its linked related products in the same order and never splits a relationship across orders.