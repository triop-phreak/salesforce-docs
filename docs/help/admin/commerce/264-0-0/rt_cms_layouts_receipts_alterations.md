---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b2acd6bbb6107d2129b251e5e3e92db21f7df67b52c856fdab15681227197c
title: Alterations Receipt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_alterations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_alterations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1594631d8d46226c439b8a035aae243ce0a7df8e41e953dd0bea0c1b0e6992a1
description: The POS app lets you print store-copy order receipts with product alterations info on top. These receipts are intended for use and record keeping in the store. Printing a store copy helps users keep track of product changes. This ensures accurate record-keeping and facilitates easy reference for store personnel.
products:
  - Commerce
release: "264"
---
# Alterations Receipt

The POS app lets you print store-copy order receipts with product alterations info on top. These receipts are intended for use and record keeping in the store. Printing a store copy helps users keep track of product changes. This ensures accurate record-keeping and facilitates easy reference for store personnel.

## Prerequisites

- **Modern POS App build**: 7.10.5 or above
- **Platform Support**: iPhone & iPad
- **Offline Support**: Yes
- **Technical Prerequisites**
    - Product alterations must be configured

## POS App Behavior

When an order has alterations, a button "Print Back of House Receipt" will be shown.

Once selected, the alterations receipt or receipts will be printed out. A receipt will be printed out for every alteration found - these are identified by "tokenNumber".

The format of the receipt will be the same as a regular receipt, but with the alterations information at the top:

1. The number of alteration being printed will be at the top right of the receipt.
2. If there are three receipts, "1/3" will be printed for the first one, "2/3" for the second, and "3/3" for the third.
3. The last four characters of the customer ID will be printed with the biggest size and centered.
4. The last name of the customer will be printed in big size.
5. The "readyDate" of the alteration will be printed in big size.

![An example of an alteration retreat for the first of two alterations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_alterations_example.png)

In case of error, a message will be shown to the user indicating which alteration numbers failed to print.

## Known Issues & Restrictions

The new button is not available in custom order confirmation layouts.