---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5939520617572fbbe2636d5dbe872dcdbb5c279b4d03e6c483a22df7ba7b7716
title: Release Notes for Modern POS Version 10.1.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_1_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_1_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 098a9576cad1bee00981fc78f93232d55e74452e1c6ee5ae44712ebfc7285f70
description: Release notes for Modern POS Version 10.1.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.1.1

Release notes for Modern POS Version 10.1.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 10.1.1 r26272. The prior production release is [Release Notes for Modern POS Version 10.0.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_0_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.0.1, including features, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Associate Activity Report ([Access Associate 360 Report on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_associate_360_pos.htm&release=264.0.0&type=5 "Track assocate's individual productivity. Use snapshots of key metrics to better benchmark and course-corret relative to targets that determine performance and compensation."))
- Search and View Gift Registries on POS App ([Viewing Gift Registries on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_gift_registries.htm&release=264.0.0&type=5 "Gift registries are supported in the POS app through an SPI. Using the SPI, businesses can access gift registries. Shoppers can make purchases off the registrant's list that can be noted back for the correct amount updates. Registrants can also use the store POS to return registry items in one transaction, irrespective of how many orders those items originated from"))
- Update Default Customer Address via NetSuite ([Setting Default Shipping Addresses on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_shipping_address.htm&release=264.0.0&type=5 "Point of Sale allows merchants using NetSuite to set default addresses on the POS app. This can be done when adding a new shipping address in the cart for online products, signing up a customer, or updating a customer's profile address. When a shipping address is set as the default, it updates the customer's profile address both in the POS app and in NetSuite."))
- Support Cart Operations via External Product Webpages ([Supporting Punchout Webpages](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience."))
- Support Check as a Tender for No Receipt Returns (NRR) ([No Profile No Card No Receipt Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_overview.htm&release=264.0.0&type=5 "Allow returns for customers who don’t have a purchase receipt or a customer profile. No Profile, No Card, No Receipt Returns (NRR) in Point of Sale are performed at the lowest historical price and only if the returning item is still available in the system."))
- Support 2-Step Carton Receiving for Warehouse/Store ([ASN Receivings On POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&release=264.0.0&type=5 "Set up accurate inventory receiving, check merchandise against prearrival notifications, and set reason codes for inventory mismatches in Point of Sale."))
- Enhance Serialized Inventory Support for Cycle Counts and Adjustments (l[Configure Cycle Count Options](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_configure_cycle_count_options.htm&release=264.0.0&type=5 "Improve cycle counts using serialized inventory and bulk entry to identify and track individual items uniquely in Point of Sale CMS."), [Managing Inventory: Inventory Adjustment Batch](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_managing_inventory_adjustment_batch.htm&release=264.0.0&type=5 "Adjust inventory counts for your store items in Point of Sale CMS and gain better insights into the adjustments via reports."))
- Enhance Deposits at Line Item Level ([Configure Deposits at Item Level for POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_deposits_item_level_configure.htm&release=264.0.0&type=5 "Customize deposit percentages within the POS app to meet specific business needs. Configure rules in CMS for different store types and define requirements based on product attributes or specify that fulfillment and shipping methods require full payment. Deposit details are clearly displayed in the POS app, including during returns and order edits, ensuring transparency and control over payment options."))
- Enhance Inventory Lookup Based on Zip Code ([Inventory Lookup on PDP via SPIs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_lookup_inventory_spis.htm&language=en_US))
- Enhance Void Cart Logins with System Reason Codes ([Void Cart Webhook Scenarios and Reason Codes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_export_suspend_void_data.htm&language=en_US))
- Enhance Inventory Overview by Product Style ([Inventory Overview in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_lookup_inventory_spis.htm&language=en_US))
- Enhance App Config Segmentation Based on Device Type ([App Configs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app.htm&release=264.0.0&type=5 "Customize and manage multiple app configs to tailor the appearance and behavior of POS for different use cases or segments, ensuring each register uses the most appropriate settings for its specific scenario. This flexibility enhances user experience and operational efficiency."))
- Enhance Cash Calculator Support for Bank Deposits ([Opening and Closing a Store for the Day](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_open_close_store.htm&release=264.0.0&type=5 "Streamline both the opening and closing processes of stores directly through the Retail Cloud Point of Sale (POS) app."))

## Bug Fixes

| Order Management |
| --- |
| Total tax is now correctly calculated using the netSummary from the cart response, rather than the information from the shipping method object |

| Payments |
| --- |
| Verifone PDSK terminal does not update its connection state in POS when disconnected while displaying a virtual receipt |

| UI/UX |
| --- |
| iPhone Delivery Zip text overlaps with the zip code textbox when entering the zip code for the second time |
| Fixed remaining balance misplacement when adding a partial payment on the multi-tender screen |
| Cart options disappear when store associate clicks **Keep Trying Online** |
| iPhone After the empty zip code validation message disappears, the Zip Code textbox and arrow icon padding are missing |
| iPhone Removing an already added coupon to the cart leads to the **Enter coupon** textbox misplacement |
| In the Shipped Status of the Transfer View report, added serial number details are not displayed |
| When scanning a casePack ID, Zebra Scanner app shows a **Product not found** error message, but works fine when using the iPad camera or Socket scanner |

| Offline |
| --- |
| Portugal Offline Transactions - High Precision VAT Calculation: POS app now sends 5-decimal positions VAT amounts offline for Portugal |

| Miscellaneous |
| --- |
| For Store-to-Store (STS) and Return to Vendor (RTV) inventory flows, when creating a new transfer and scanning multiple products, the serial number of the first product added by default pre-populates the second serialized product |
| Idle timeout popup automatically closed when switched to offline mode, leading to an automatic timeout after 30 seconds |
| On the Order History and Returns screens, order data is now prioritized over feed information when showing product details |
| Product search inline deep link is not working on PDP or other layouts |
| The {created\_by} tag is not displaying on the RTV template |
| No print transaction data leading to print failure or empty declined response leading to print failure |
| Epson printers with accessories experience serialized disconnects and connects when connecting to Printer B without disconnecting from Printer A |
| Ensure only a single printer is selected at any given time |
| Session timer triggers a logout when cart tendering has already started. |
| When trying to print the X and Z report while the printer cover is open, app gets stuck in the **printing...** popup |

## Open Issues

| Cart |
| --- |
| Session timeout does not work when placing an order in multi-tender (#50415) |
| For the **Pick up later, current store** option, the product serial number should not display when the associate changes the pickup from Current Store and Fulfill from Auto route (#50395) |
| App does not show an error message when the user enters incorrect SSN information while using Finance tender to checkout (#50498) |
| Transaction discount with no reason is not reflected in the Summary detail section (#50081) |

| Order Management |
| --- |
| Unable to add a product to cancel a Buy Online, Fulfill In Store (BOFIS) order using an external scanner; works fine when adding the product using the **Add Product** toggle (#50688) |
| For add-on products, the sale price is always shown instead of the store price when the item has an in-store fulfillment type (#50643) |
| App does not show an error message when the user enters incorrect SSN information while using Finance tender to checkout (#50498) |

| Offline |
| --- |
| When voiding a cart, details such as return items and order total are missing from its TLog entry (#50581) |

| UI/UX |
| --- |
| The **No tills** page is shown in Active Till when app goes to the background and then returns to the foreground (#50692) |
| When canceling a product while editing an order, the product information shows default values (#50516) |
| For custom-made products, when any of the product properties text is long, the return reason and delete icon overlap (#50226) |
| Clienteling screen shows the overlapped UI when app is moved to background/foreground on the screen. (#50783) |

| Miscellaneous |
| --- |
| Users receive an error message **Error 1025: The data capture context has been disposed and cannot be used anymore** when scanning random product IDs or numbers (#50699) |
| When initiating a credit card transaction and killing the app during payment authorization, after relaunching the app and trying to sync the order from the Pending Transactions screen, a **Terminal not connected** error message is displayed (#50589) |
| Associates receive a **failed to open port...** error message when trying to print a receipt with the printer cover open while moving the app between the background and foreground (#50285) |
| App gets stuck in the **printing receipt** popup after printing the receipt when moving the app between the background and foreground (#50227) |
| Verifone terminal does not update its connection state if it gets disconnected after a payment is initiated (#50160) |