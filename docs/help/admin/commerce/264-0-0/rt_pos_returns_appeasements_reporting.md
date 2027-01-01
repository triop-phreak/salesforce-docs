---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9430480b6ae237d2b67ab2846ec8549ec334b0a9cbd18fdcfaef2faa54a6b48f
title: POS App Appeasements Reporting and Known Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_appeasements_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e0d7151443c82faabde1e572c95009d5d0f5f6b1858acd953a1c5e53ef89ee
description: Understand the different reporting aspects across the Point of Sale Electornic Journal, Transaction Logs, and Successful Orders for post-sale appeasements.
products:
  - Commerce
release: "264"
---
# POS App Appeasements Reporting and Known Issues

Understand the different reporting aspects across the Point of Sale Electornic Journal, Transaction Logs, and Successful Orders for post-sale appeasements.

## Electronic Journal

In the Electronic Journal (EJ) report, any edited order (configured as "EDIT\_ORDER," "APPEASEMENT," or "EDIT\_ORDER\_AND\_APPEASEMENT") is recorded as an _EDIT\_ORDER_ transaction type. Discount values and other details are documented in the transaction details.

For refunds given to a customer after an order has been edited, the transaction is recorded in the EJ as "Edit Refund." However, any new items added to the edited order are recorded as "Edit Sale," which may increase the total balance beyond the original amount.

## Transaction Logs

In the [https://help.salesforce.com/s/articleView?id=commerce.rt\_adv\_config\_export\_tlog.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&language=en_US) report, appeasements are documented under the `appeasementEligibility` attribute, including their discount values. If an appeasement is added to an order with a discount, the order's updated JSON is sent. The order now includes the discount object that represents the appeasement.

## Successful Orders

In the Successful Orders report, the appeasement value is noted under _Discounts (Price override or promo discount)_.

## Known Issues & Restrictions

If a promotion or discount is applied to an order, it’s retained when the order is edited. However, new promotions can't be applied during the edit. Users can only apply manual discounts—not promotions—when editing an order.