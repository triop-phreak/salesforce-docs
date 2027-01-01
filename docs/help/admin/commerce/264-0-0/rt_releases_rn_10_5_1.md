---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9447007ad3f4d8a2a710cdc4d28970fc6017b004f6aa90b5598c706e840721ae
title: Release Notes for Modern POS Version 10.5.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_5_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_5_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa79378f3ff74628501c1f9b6932b539d95bb5c2d97bbab41e79b347338c3003
description: Release notes for Modern POS Version 10.5.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.5.1

Release notes for Modern POS Version 10.5.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 10.5.1 r26545. The prior production release is [Release Notes for Modern POS Version 10.4.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_4_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.4.1, including features, bug fixes, and open issues.")

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Start Returns from Order History\* ([Returns & Exchanges](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale."))
- POS Sales Reports: Filter by Order Type ([Reconciliation Report on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_reconciliation_report.htm&release=264.0.0&type=5 "View key fields from from any of the past seven days in the reconciliation report and print it on a receipt printer.") [Sales and Hourly Sales Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5 "Configure and access total and hourly sales reports in the Point of Sale (POS) app."))
- Report Approver ID for any Manager override in EJ ([View and Edit Electronic Journal Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud."))
- Block Returns of Unshipped Send Sale Orders ([Managing Buy Online, Fulfill In Store (BOFIS) Orders](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bofis.htm&release=264.0.0&type=5 "Process Buy Online, Fulfill In Store (BOFIS) orders in the POS app. Store associates pack, ship, and manage orders fulfilled from the store."))
- Support NRR Search Layout ([No Profile, No Card, No Receipt Returns (NRR)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_overview.htm&release=264.0.0&type=5 "Allow returns for customers who don’t have a purchase receipt or a customer profile. No Profile, No Card, No Receipt Returns (NRR) in Point of Sale are performed at the lowest historical price and only if the returning item is still available in the system."))
- New Transaction Types for EJ ([View and Edit Electronic Journal Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.") [Till Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time."), [Applying Manual Discounts & Price Corrections in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_discounts_corrections.htm&release=264.0.0&type=5 "Efficiently manage pricing adjustments and errors at checkout using manual discounts and price corrections in the POS app. Discounts can be applied, for instance, to damaged items. You can also set checks and manager approval rules to limit the changes that associates can make. Configure these settings in CMS before using them in the POS app."))
- Certify: Adyen M450 Payment Terminal, Adyen AMS1

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note \*This feature is available to all customers, regardless of whether Salesforce is used as the return controller. We are addressing this open issue, and a solution will be included in Modern POS Version 10.6.1 to prevent this from showing for merchants who do not process returns through our platform.

## Bug Fixes

| Cart |
| --- |
| CartId is not reset after even exchange failure |
| Unable to overwrite transaction level discount with same reason. |

| UI/UX |
| --- |
| Do not load product from backend on the main thread in cart screen |

| Miscellaneous |
| --- |
| Missing type in the request for payment transaction logs for some payment activities. |
| Getting network lost message once app is backgrounded after initiating refund on terminal |
| Encrypt associate login password in Keychain |
| Encrypt Payloads that contain Attribution information in Offline Tables like Offline Activities, Drawer Activity, etc |
| PLP Crashes - cleaned up forced unwrapping of variables |

## Open Issues

| Cart |
| --- |
| Offline: Bank deposit shows as 0 for a cart item after applying a discount (#51710) |
| Product cell actions not updating correctly for add-on items in the Edit Order flow (#50918) |
| In-store return line item disappears when changing the fulfillment type from Ship to Home to In-Store (#49059) |

| Order Management |
| --- |
| In the Edit Order flow, when attempting to modify the deposit order, the shipping method gets reset (#52332) |

| UI / UX |
| --- |
| Suspended cart screen data overlap with amount and customer name on an ipad mini (#52907) |
| Removing all product attributes on the CMS results in UI overlaps on the Order Details and Order Returns screens (#51520, #51521) |
| iPhone: **Unit price** and **Bdeposit** values overlapping on the Return Selection screen (#52252) |
| iPhone: **Cannot return a gift card** label overlapping with gift card product image on the Return Selection screen (#52251) |
| UI issue on the Return Selection screen when all attributes are removed from the product cell configuration (#51521) |
| UI issue on the Order Details screen when all attributes are removed from the product cell configuration (#51520) |