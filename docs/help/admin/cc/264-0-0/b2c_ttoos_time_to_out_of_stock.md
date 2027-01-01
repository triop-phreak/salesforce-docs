---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241be1f9da2297aaec697dc745dc7b979f53f80e092faf2d1703b6dc5caa81ff
title: Time to Out of Stock
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ttoos_time_to_out_of_stock.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ttoos_time_to_out_of_stock.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c7d4a76943816fa2b308f4c1b18fea0f812d0e5dc36321f10d99c0e6909ec36
description: Time to out of Stock (TTOOS) is the estimated time before a B2C Commerce product goes out of stock.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Time to Out of Stock

Time to out of Stock (TTOOS) is the estimated time before a B2C Commerce product goes out of stock.

TTOOS (Time to out of Stock) is the estimated time before a product goes out of stock. Specifically, it's the ratio between the Available To Sell (ATS) attribute and the Sales Velocity attribute value for the most recent day. Special rules apply for variation products, product sets, and potentially product bundles. TTOOS is the same for all sites that share an Inventory list, so it's a site-specific value.

TTOOS:

- Salesforce B2C Commerce computes this value in real time
- Can’t be imported or exported
- Isn’t staged, so its value is specific to an instance

## Standard Product

Where product (p) is a standard product or product bundle for a site that uses an inventory list

- If out of stock, TTOOS = 0.0
- If perpetual available, TTOOS(p) = 1.0
- If Sales Velocity Day(p) is 0, TTOOS(p) = 1.0
- If Sales Velocity Day(p) not available, TTOOS(p) = 0.0
- If ATS(p) not available, TTOOS(p) = 0.0
- Otherwise, TTOOS(p) = ATS(p) / Sales Velocity Day(p)

Normal Product or Bundle with Inventory List Example

Product 1 - not in stock

InStock: false

TTOOS: 0.0

Product 2 - perpetual

IsPerpetual: true

TTOOS: 1.0

Product 3 - no sales velocity information

Sales Velocity: n/a

TTOOS: 0.0

Product 4 - no ATS information

ATS: n/a

TTOOS: 0.0

Product 5

ATS: 5000

Sales Velocity: 10.5 (per hour)

TTOOS: 5000 / 10.5 = 476.19

## Base Product

`TTOOS(mp) = AVERAGE(TTOOS(vpX))`

- _mp_ is a base product,
- _vpX_ are online variations of the base product

Example 1

Variation product 1

ATS: 4800

Sales Velocity: 30 (per hour)

TTOOS: 4800 / 30 = 160.0

Variation product 2

ATS: 15

Sales Velocity: 1 (per hour)

TTOOS: 15 / 1 = 15.0

Base product

TTOOS: AVERAGE(160.0, 15.0) = 87.5

## Product Bundle

TTOOS for a product bundle is the least amount of time to out of stock for any product in the bundle.

`TTOOS(_bp_) = MIN(TTOOS(_cpX_ ))`

Where:

- _bp_ is a product bundle
- _cpX_ are online products in the bundle for a site that doesn't use an inventory list

Product Bundle Examples If Site Does Not Use Inventory List

Product 1 in bundle

ATS: 550

Sales Velocity: 10 (per hour)

TTOOS: 550 / 10 = 55.0

Product 2 in bundle

ATS: 250

Sales Velocity: 10 (per hour)

TTOOS: 250 / 10 = 25.0

Product bundle

TTOOS: MIN(55.0, 25.0) = 25.0

## Product Set

TTOOS for a product set is the average time to out of stock across all products in the set.

`TTOOS(_sp_) = AVERAGE(TTOOS(_cpX_))`

Where:

- _sp_ is a product set
- _cpX_ are online products in the set

Example 1

Product 1 in set

ATS: 240

Sales Velocity: 20 (per hour)

TTOOS: 240 / 20 = 12.0

Product 2 in set

ATS: 100

Sales Velocity: 100 (per hour)

TTOOS: 100 / 100 = 1.0

Product set

TTOOS: AVERAGE(12.0, 1.0) = 6.5