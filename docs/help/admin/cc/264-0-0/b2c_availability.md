---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1473f6bbdcffb629d55fa9c1809b28c0bb9c0b953d595d9a19477ad85548bd2b
title: Availability for Active Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a34fa1f7b9fc80e8d242687b5686aefda9c9c32e2cd0080274d4fe3d0c3723
description: Availability is the normalized ratio between the Allocation attribute and the Available To Sell (ATS) attribute of a B2C Commerce product inventory record. Special rules apply for variation products, product sets, and potentially product bundles. Availability is the same for all sites that share an Inventory list, so it's basically a site-specific value.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Availability for Active Data

Availability is the normalized ratio between the Allocation attribute and the Available To Sell (ATS) attribute of a B2C Commerce product inventory record. Special rules apply for variation products, product sets, and potentially product bundles. Availability is the same for all sites that share an Inventory list, so it's basically a site-specific value.

Availability:

- Isn’t staged and values are specific to each instance
- Is a ratio value from 0.0 through 1.0
- Salesforce B2C Commerce computes values in real time

## Standard Product

Example: Standard Product and Bundled Products Within an Inventory List

Allocation(p: 50)

ATS(p: 10)

Availability(p: 10 / 50 = 0.20)

## Base Product and Variations

If the number of online variations is zero, then the availability of the base product is zero.

Otherwise, the availability of a base product is equal to the sum of the availability of each variation product divided by the total number of variation products. Availability is calculated using the following formula:

`Availability(_mp_) = SUM(Availability(_vpX_)) / _X)_`

Where:

_mp_ is a base product

_vpX_ are online variantion products of the base product

_X_ is the number of online variation products

Example: Base Product Within an Inventory List

Variation product 1

Allocation: 50

ATS: 10

Availability: 0.20

Variation product 2

Allocation: 100

ATS: 10

Availability: 0.10

Base Product

Availability: (0.20 + 0.10) / 2 = 0.15

## Product Bundle

A product bundle’s availability is the availability of its least available product, because products in a bundle can't be purchased separately. B2C Commerce calculates availability using the following formula:

`Availability(_bp_) = MIN(Availability(_cpX_))`

## Product Set

A product set’s availability is the availability of its most available product, because products are purchased individually, but are promoted through a set. So customers can purchase any item in a set that’s still available. B2C Commerce calculates availability using the following formula:

`Availability(_sp_) = MAX(Availability(_cpX_))`

Where

_sp_ is a product set

_cpX_ are online products in the set

Example: Product Set Within an Inventory List

Product 1 in set

Allocation: 50

ATS: 10

Availability: 0.20

Product 2 in set

Allocation: 100

ATS: 10

Availability: 0.10

Product set

Availability: MAX(0.20, 0.10) = 0.20