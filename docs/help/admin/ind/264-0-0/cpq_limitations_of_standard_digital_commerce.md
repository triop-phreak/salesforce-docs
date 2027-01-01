---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cc5c4cca5e24e733522be757fcc12799bc3258a18934d8ddb2294f104824fa6
title: Limitations of Standard Digital Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cpq_limitations_of_standard_digital_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_of_standard_digital_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7117ddaad37448b405c017ad62f3c69d5987ce22f9fee73af0ff8d5b772f499
description: Recent system upgrades have expanded overall processing capacity, enabling larger cart sizes, deeper product bundles, and higher attribute volumes. While overall performance has increased by up to 62%, the absolute maximums for extreme transactions are now governed by underlying platform constraints, such as database thresholds and memory limits, rather than the CPQ application itself.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limitations of Standard Digital Commerce

Recent system upgrades have expanded overall processing capacity, enabling larger cart sizes, deeper product bundles, and higher attribute volumes. While overall performance has increased by up to 62%, the absolute maximums for extreme transactions are now governed by underlying platform constraints, such as database thresholds and memory limits, rather than the CPQ application itself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

Limits for Standard Digital Commerce. These tables list the various limits in Standard Digital Commerce.

## Catalog Compile Cache Batch Jobs Limits:

- Configuration 1
- Total No of Catalog: 1
- Number of Records/Catalog: 480
- Bundle/Catalog: 120
- Promotion/Catalog: 50
- Standalone/Catalog: 310
- Attributes/Product: 15
- Rules/Product: 5
- ContextDimensions: 10
- ContextScope: 3

- Configuration 2
- Total No of Catalog: 30
- Number of Records/Catalog: 1500
- Bundle/Catalog: 160
- Promotion/Catalog: 200
- Standalone/Catalog: 1150
- Attributes/Product: 15
- Rules/Product: 1
- ContextDimensions: 10
- ContextScope: 3

Here are the latest performance impacts at higher catalog volumes.

- Configuration 1
- Total No of Catalog: 1
- Number of Records/Catalog: 480
- Total Catalog Product Relationships: 480
- Line Items/Bundle: 11
- Number of Rules in Org: 100
- Time Taken: 2 mins

- Configuration 2
- Total No of Catalog: 30
- Number of Records/Catalog: 1500
- Total Catalog Product Relationships: 45000
- Line Items/Bundle: 11
- Number of Rules in Org: 100
- Time Taken: 20 mins

See an instance for Bundle limits for Basket Operation:

- Transaction: AddtoBasket
- Bundle Size (Number of OLI): 31
- Number of Bundle: 1
- Depth: 3
- Total Number of Rules (equally distributed between OLIs) - Eligibility Rules: 1
- Number of Attributes/Line Item: 15
- Total Number of Attributes (equally distributed between OLIs) - General: 465

Here are some instances for Single Basket Limits:

- AddwithNoConfig
- Transaction: AddwithNoConfig
- Total Line Items: 238
- Line Items / Bundle: 11
- Number of Bundles: 21
- Number of Standalone: 7
- Depth for Bundle Products: 3
- Total Number of Rules (equally distributed between OLIs) - Eligibility Rules: 5
- Number of Attributes/Line Item: 15
- Number of Attributes (equally distributed between OLIs) - General: 3570

- AddWithConfig
- Transaction: AddWithConfig
- Total Line Items: 236
- Line Items / Bundle: 11
- Number of Bundles: 21
- Number of Standalone: 5
- Depth for Bundle Products: 3
- Total Number of Rules (equally distributed between OLIs) - Eligibility Rules: 6
- Number of Attributes/Line Item: 15
- Number of Attributes (equally distributed between OLIs) - General: 3540

- CreateCartWithAssets
- Transaction: CreateCartWithAssets
- Total Line Items: 236
- Line Items / Bundle: 11
- Number of Bundles: 21
- Number of Standalone: 5
- Depth for Bundle Products: 3
- Total Number of Rules (equally distributed between OLIs) - Eligibility Rules: 6
- Number of Attributes/Line Item: 15
- Number of Attributes (equally distributed between OLIs) - General: 3540

Catalog Compile Cache Batch Jobs Limits alternate view:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Parameter</td><td class="slds-cell-wrap" style="vertical-align:top;">1 Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">30 Catalogs</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Records per Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">480</td><td class="slds-cell-wrap" style="vertical-align:top;">1500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bundle/Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">120</td><td class="slds-cell-wrap" style="vertical-align:top;">160</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bundle/Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Standalone/Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">310</td><td class="slds-cell-wrap" style="vertical-align:top;">1150</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Attributes/Product</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Rules/ Product</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">ContextDimensions</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">ContextScope</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td></tr></tbody></table>

Performance impact at higher catalog volumes (alternate view):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Parameter</td><td class="slds-cell-wrap" style="vertical-align:top;">1 Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">30 Catalogs</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Records/Catalog</td><td class="slds-cell-wrap" style="vertical-align:top;">480</td><td class="slds-cell-wrap" style="vertical-align:top;">1500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Catalog Product Relationships</td><td class="slds-cell-wrap" style="vertical-align:top;">480</td><td class="slds-cell-wrap" style="vertical-align:top;">45000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Line Items/Bundle</td><td class="slds-cell-wrap" style="vertical-align:top;">11</td><td class="slds-cell-wrap" style="vertical-align:top;">11</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Rules in Org</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Time Taken</td><td class="slds-cell-wrap" style="vertical-align:top;">2 mins</td><td class="slds-cell-wrap" style="vertical-align:top;">20 mins</td></tr></tbody></table>

Single Bundle limits for Basket Operation (alternate view):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Parameter</td><td class="slds-cell-wrap" style="vertical-align:top;">AddtoBasket</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bundle Size (Number of OLI)</td><td class="slds-cell-wrap" style="vertical-align:top;">31</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Bundle</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Depth</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Number of Rules (equally distributed between OLIs) - Eligibility Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Attributes/Line Item</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Number of Attributes (equally distributed between OLIs) - General</td><td class="slds-cell-wrap" style="vertical-align:top;">465</td></tr></tbody></table>

Single Basket limits (alternate view):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Parameter</td><td class="slds-cell-wrap" style="vertical-align:top;">AddwithNoConfig</td><td class="slds-cell-wrap" style="vertical-align:top;">AddWithConfig</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateCartWithAssets</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Line Items</td><td class="slds-cell-wrap" style="vertical-align:top;">238</td><td class="slds-cell-wrap" style="vertical-align:top;">236</td><td class="slds-cell-wrap" style="vertical-align:top;">236</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Line Items / Bundle</td><td class="slds-cell-wrap" style="vertical-align:top;">11</td><td class="slds-cell-wrap" style="vertical-align:top;">11</td><td class="slds-cell-wrap" style="vertical-align:top;">11</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Bundles</td><td class="slds-cell-wrap" style="vertical-align:top;">21</td><td class="slds-cell-wrap" style="vertical-align:top;">21</td><td class="slds-cell-wrap" style="vertical-align:top;">21</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Standalone</td><td class="slds-cell-wrap" style="vertical-align:top;">7</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Depth for Bundle Products</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Number of Rules (equally distributed between OLIs) - Eligibility Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">6</td><td class="slds-cell-wrap" style="vertical-align:top;">6</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Attributes/Line Item</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Attributes (equally distributed between OLIs) - General</td><td class="slds-cell-wrap" style="vertical-align:top;">3570</td><td class="slds-cell-wrap" style="vertical-align:top;">3540</td><td class="slds-cell-wrap" style="vertical-align:top;">3540</td></tr></tbody></table>

Note: It is recommended to have less than 50,000 Catalog Product Relationships for running the compiled jobs.

Cacheable APIs

Salesforce also provides a set of cacheable APIs (also known as Digital Commerce APIs) that enable consumer shopping use cases where the user is often anonymous until well into the checkout process. These APIs cache responses by customer context to deliver faster response times and higher scalability than is possible that use the cart-based non-cacheable APIs. These APIs also enable browsing for eligible offers without first creating a cart for the shopper.

Our CPQ Cacheable APIs are currently intended to support the Basket based scenarios. While it is our intent to support various Product Catalog scenarios, it’s important to note that specific guardrails must be respected to get the best performance out of these Cacheable APIs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note We recommend that the number of Baskets, Orders, and Order lines processed in your org not exceed the listed limits. Contact your Salesforce account representative to understand how Salesforce can scale to meet your needs. This is classic DC can go over Standard DC.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example : Typical Shopping Funnel for New Prospect

In this example, little of the shopping traffic results in an order. The API calls in the table next simulate this shopping funnel:

- 75% Browsing Only
- 20% Browsing and Adding Items to Basket
- 05% Browsing, Adding Items to Basket and CheckOut

- Configuration 1
- Number of Line Items in Baskets: Up to 10
- Number of Products in Sales Catalog: 1,500
- Depth of Product Bundle Hierarchy per Line: Up to 3
- Peak Number of API Calls per Hour (w/o Digital Commerce Gateway): 782,000
- Peak Number of API Calls per Hour (w/ Digital Commerce Gateway): 2,084,000
- Peak Number of Orders per Hour (w/o Digital Commerce Gateway): 2,600
- Peak Number of Orders per Hour (w/ Digital Commerce Gateway): 6,700
    - Configuration 2
    - Number of Line Items in Baskets: Up to 23
    - Number of Products in Sales Catalog: 1,500
    - Depth of Product Bundle Hierarchy per Line: Up to 3
    - Peak Number of API Calls per Hour (w/o Digital Commerce Gateway): 602,000
    - Peak Number of API Calls per Hour (w/ Digital Commerce Gateway): 1,602,000
    - Peak Number of Orders per Hour (w/o Digital Commerce Gateway): 1,900
    - Peak Number of Orders per Hour (w/ Digital Commerce Gateway): 5,000

The test was carried out with a catalog containing 1500 products with an average of 12 attributes including 2 configurable attributes per product. The test warmed up all caches ahead of time so there are zero cache misses.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example : Typical Shopping Funnel for Existing Customers

In this example, every returning customer places an order, while many new prospects leave before checkout. The API calls in the table next simulate this shopping funnel.

- New Customer Orders
- 20% Browsing Only
- 10% Browsing and Adding Items to Basket
- 05% Browsing, Adding Items to Basket and CheckOut

- Returning Customer Orders
- 65% Browsing, Adding Assets and Items to Basket and CheckOut

This is a significant difference in system performance based on the complexity of the basket. The more line items and deeper the product bundles, the more processing power is required, which directly impacts throughput.

Here is the structured breakdown:

- Configuration 1 (Up to 10 Line Items / Basket)
- Number of Line Items in Baskets: Up to 10
- Number of Products in Sales Catalog: 1,500
- Depth of Product Bundle Hierarchy per Line: Up to 3
- Peak Number of API Calls per Hour (w/o Digital Commerce Gateway): 386,000
- Peak Number of API Calls per Hour (w/ Digital Commerce Gateway): 490,000
- Peak Number of Orders per Hour (w/o Digital Commerce Gateway): 16,800
- Peak Number of Orders per Hour (w/ Digital Commerce Gateway): 34,300
    - Configuration 2 (Up to 23 Line Items / Basket)
    - Number of Line Items in Baskets: Up to 23
    - Number of Products in Sales Catalog: 1,500
    - Depth of Product Bundle Hierarchy per Line: Up to 3
    - Peak Number of API Calls per Hour (w/o Digital Commerce Gateway): 157,000
    - Peak Number of API Calls per Hour (w/ Digital Commerce Gateway): 323,000
    - Peak Number of Orders per Hour (w/o Digital Commerce Gateway): 11,200
    - Peak Number of Orders per Hour (w/ Digital Commerce Gateway): 22,700The test was carried out with a catalog containing 1500 products with an average of 12 attributes including 2 configurable attributes per product. The test warmed up all caches ahead of time so there are zero cache misses.

## Governing Ceilings for Standard DC APIs

Three ceilings govern Standard DC API performance, independent of heap.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Ceiling</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10M-character Apex String limit</td><td class="slds-cell-wrap" style="vertical-align:top;">Affects AddToBasket API for single bundle such as the response payload exceeds the 10 MB serialization cap.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CPU-bound CreateCartwithAsset API</td><td class="slds-cell-wrap" style="vertical-align:top;">Reaches the Apex CPU wall; lands at approximate 450.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SOQL-101 Limit</td><td class="slds-cell-wrap" style="vertical-align:top;">1 trigger fires 1 SOQL per line item on GetOfferDetails API; hard cap at ~100 LI, independent of attributes.</td></tr></tbody></table>