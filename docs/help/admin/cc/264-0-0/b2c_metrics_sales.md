---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5dd7efe8b1609df36034d49e5b7b249155cdcceb1aa9a323bcacafb4edac9f2
title: Sales Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_metrics_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1264d71d93e0cb57d640ba9c93a52a45068977dd867c35e95cee94277705d393
description: All users can view live B2C Commerce sales metrics, such as the number of orders and baskets created.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sales Metrics

All users can view live B2C Commerce sales metrics, such as the number of orders and baskets created.

## Orders

The Orders metric is the number of orders created across all sites per minute. The report doesn’t update for failed or canceled orders.

Use cases:

- Understand normal order rate patterns to discover when there are irregularities.
- To monitor sale events, track Order Rates in real time during a sale event.
- Correlate the sales metrics with performance metrics to understand any unexpected order rate drops.

## Basket Creations

The Basket Creations metric is the number of baskets created across all sites per minute.

Use cases:

- To monitor sale events, track real-time basket creation. This metric indicates general user behavior and helps track conversions.
- Compare basket creations with storefront requests and session rates. If there's a 1:1 relationship between these measures, it often means that there’s a bug in the code that creates empty baskets per request or session.

## Basket Updates

The Basket Updates metric is the number of basket updates, which include products added or removed, across all sites per minute.

Use cases:

- To monitor sale events, track real-time basket update rates. This metric indicates general user behavior and helps track conversions.
- Correlate requests and basket metrics to get insight into the ratio of users adding products to their cart.