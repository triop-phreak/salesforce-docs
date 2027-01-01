---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c19857d9d33e44edb1eb988fee8ced53164dcf0609e2eb0dc680c0dd00940d5a
title: Manage Payment Methods in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c587fb3b74e5496b633160fc44750d69ce2846d3ff94557ab6cb0aaadf5b9e9
description: Use Business Manager to create and manage your payment methods, which rely on the payment processors you have already created.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Payment Methods in B2C Commerce

Use Business Manager to create and manage your payment methods, which rely on the payment processors you have already created.

Restrict payment methods and cards by customer group, billing country, and payment amount (min/max range) using the default payment methods:

- BML (Bill me later)
- CREDIT\_CARD
- GIFT\_CERTIFICATE
- BANK\_TRANSFER

You can also add and manage credit and debit cards to be used by Salesforce B2C Commerce.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** **Ordering** | **Payment Methods**.
2. On the Payment Methods List page:
    
    - You can't delete a default payment method. You can only disable it.
    - Drag the column headers to change the sort order.
3. On the Payment Method List page, click **New** to create a payment method. The method ID must be unique. Enter this information:
4. Enter the information for the payment method and click **Apply** to save the changes.
5. Click **Credit/Debit Cards** to open a page that lets you manage cards that are in the context of the default payment method CREDIT\_CARD, and not for any other payment method.
    
    When you select the CREDIT\_CARD payment processor (from the payment processor list), you can drag to reorder credit and debit cards.