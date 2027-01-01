---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d336f7dd533d1b5d118e35a0d126bc1d78487ddd503105d58be982fcc6867d76
title: Release Notes for Modern POS Version 10.4.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_4_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_4_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c11f343e4883d52ca85328d420a69e91ad86a8c824993bf83390a10cb898ff94
description: Release notes for Modern POS Version 10.4.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.4.1

Release notes for Modern POS Version 10.4.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 10.4.1 r26492. The prior production release is [Release Notes for Modern POS Version 10.3.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_3_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.3.1, including features, bug fixes, and open issues.")

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Activation Code Retrieval via SPI for Digital Products ([Activation Codes via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_activation_code.htm&language=en_US))
- Optional Personal Check Entry Validation ([Tender Business and Personal Checks in the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tender.htm&release=264.0.0&type=5 "The POS app supports both personal and business checks as a tender type. For business checks, only the check amount and check number are required. For personal checks, users can turn on or disable verification. If verification is enabled, all fields—routing number, check number, account number, check amount, and license details—must be entered. If disabled, only the check number, check amount, and license details are required."))
- Enhanced Advanced Shipping Notice With Shipping Carrier Details ([Advanced Shipping Notice (ASN) Report](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_asns.htm&release=264.0.0&type=5 "View details of received inventory or start the receiving process from different stores. Access the report in Point of Sale CMS or configure a deep link in the POS app."))
- Enhance Corporate Transfers to Support Multiple Tracking Numbers in a Single Transfer - Receiving ([Managing Inventory: Corporate Transfers (CTS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences."))
- Adyen Webhook Handling for Returns and Order Total Validation ([Validating Refunded Amounts via Adyen Refund Webhooks](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_validate_refunds.htm&release=264.0.0&type=5 "Point of Sale implements a validation system to block multiple fraudulent refunds tied to a specific order number. This validation uses Adyen's refund webhooks to confirm the success of refunds. All refunds (referenced and unreferenced) are validated via these webhooks."))
- Zebra Scanner Reset Barcodes in Device Manager ([Zebra Scanner Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_zebra_scanner_support.htm&release=264.0.0&type=5 "Configure your wired or wireless Zebra scanners in the Point of Sale (POS) to make sure of accurate and efficient barcode scanning."))
- Send Card Alias in Order JSON
- Remove Loyalty From Associate 360 ([Access Associate 360 Report on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_associate_360_pos.htm&release=264.0.0&type=5 "Track assocate's individual productivity. Use snapshots of key metrics to better benchmark and course-corret relative to targets that determine performance and compensation."))

## Bug Fixes

| Cart |
| --- |
| Order total mismatch in Production where customers were charged less than the cart total |
| Billing Address not being set as the default when Shipping Address is the same as the Billing Address |
| Orders doesn't have the correct tax calculated when customer with no profile is set on cart |

| UI/UX |
| --- |
| Inventory Overview CTA not respecting underline styling set in CMS |
| Offline CartOption tiles title not shown when image is not in cache |
| Thumbnail blocking Registry ID on the Gift Registry search page |

| Miscellaneous |
| --- |
| Missing tender information in Payment Transaction Logs for Verifone |
| Special characters for spacing in the date format on receipts display as **?** or **\*** on printed receipts |
| Loyalty badge not displayed on initial signup when loyalty is opted in |
| No Receipt Returns (NRR) - Same SKUs priced differently causing return cart UX issues |
| mPos(Auto till) prompts for create till after login |
| Optional gift card pin CMS setting handling |
| Scanning QR code from layout textfield using external scanner |

## Open Issues

| Cart |
| --- |
| Offline: Bank deposit shows as 0 for a cart item after applying a discount (#51710) |
| Unable to overwrite a transaction-level discount with the same reason (#50931) |
| Product cell actions not updating correctly for add-on items in the Edit Order flow (#50918) |
| In-store return line item disappears when changing the fulfillment type from Ship to Home to In-Store (#49059) |

| Order Management |
| --- |
| In the Edit Order flow, when attempting to modify the deposit order, the shipping method gets reset (#52332) |

| UI / UX |
| --- |
| Removing all product attributes on the CMS results in UI overlaps on the Order Details and Order Returns screens (#51520, #51521) |
| iPhone: **Unit price** and **Bdeposit** values overlapping on the Return Selection screen (#52252) |
| iPhone: **Cannot return a gift card** label overlapping with gift card product image on the Return Selection screen (#52251) |
| UI issue on the Return Selection screen when all attributes are removed from the product cell configuration (#51521) |
| UI issue on the Order Details screen when all attributes are removed from the product cell configuration (#51520) |

| Miscellaneous |
| --- |
| Form button is intermittently not working after placing an order in offline mode (#51711) |