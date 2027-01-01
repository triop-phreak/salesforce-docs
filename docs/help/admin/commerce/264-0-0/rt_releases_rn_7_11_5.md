---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3fef4869d9f8d3880ea8fc98d99e2ab0b4510e6e352b5486432b661abcd7edb
title: Release notes for Modern POS Version 7.11.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_11_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_11_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 149403325ffa3fda7781d521417b29e014bcdd158eb1e1b9d417bec61c9a8403
description: Release notes for Modern POS Version 7.11.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.11.5

Release notes for Modern POS Version 7.11.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all the previous releases. The earlier production release is [7.9.5](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_9_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.9.5, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Receipt enhancements for Portugal to capture customer name and NIF/VAT ID
- Portugal Fiscal
- Ability to set limits for offline pending orders
- Return receipts to show the reason code.
- Gift receipts to have fiscal signature as well
- New Deeplink for endless aisle order
- First Data Mexico Integration with Ingenico Link 2500
- New Deeplink to troubleshoot the hardware peripheral configuration (communication mode, topology, etc.)
- Capture customer information using a layout
- Healthcheck and store configuration API failures due network errors

## Bug fixes

- Customer logout when interacting with the stock overview UI on PDP
- Update sales attribution at item level when cart level attribution is set
- Epson Printer paper roll related error messaging
- Associate feedback not populating cart details when dismissed the dialog by clicking **OK**
- Inventory information does not appear when navigating from a return item in cart to PDP
- Image caching improvements to reduce crash rates
- No sale was allowed by associates in one flow. Always ensuring manager approval now
- iPod / iPhone UI overlap fixes in suspended cart and order return selection ui

## Open Issues

- Adyen Pay By Link Refunds is not supported yet
- Intermittently when user added custom made or online item+selected customer>on clicking Shipping address section>selecting add new address section but clicks cross icon-the shipping method shows **Select Shipping method**
- When the user applies cash tender for 1000 amount and leaves some amount to pay later - in summary section for ipod - the thousand is not appearing completely
- Return of a 0.0 priced item leads to a fiscalization error