---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a29bc1a174dfd34f408e837818203f2a616f9dabd7b817b3db647ef3f51bb13b
title: Point Of Sale Offline Feature Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_feature_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feature_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 909e41b7d832141030140df30737a1da05315318ee2336f9df39fb8bbc0451a5
description: Understand which Point of Sale (POS) features are supported while offline to help your associates continue to assist customers.
products:
  - Commerce
release: "264"
---
# Point Of Sale Offline Feature Support

Understand which Point of Sale (POS) features are supported while offline to help your associates continue to assist customers.

This table shows the features that are supported and not supported in offline mode.

 
| Feature | Offline |
| --- | --- |
| Associate and Manager Logins | Supported |
| Cash Pickup | Supported |
| Cash Transactions | Supported |
| Check Tender | Supported. \*usePersonalCheckValidationService\* must be disabled to support checks offline. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tender.htm&release=264.0.0&type=5 "The POS app supports both personal and business checks as a tender type. For business checks, only the check amount and check number are required. For personal checks, users can turn on or disable verification. If verification is enabled, all fields—routing number, check number, account number, check amount, and license details—must be entered. If disabled, only the check number, check amount, and license details are required.") |
| Credit Card Transactions with Terminal | Supported. Adyen, Verifone\* |
| Device Manager | Supported |
| Express Checkout | Supported. Add to cart by scanning the product |
| Line item Level Notes | Supported |
| Manual Price Override | Supported |
| No Receipt Returns | Supported |
| No Sale | Supported |
| Not on File Items | Supported |
| Order Notes | Supported |
| Printed Receipt | Supported |
| Product Catalog Browsing | Supported. Product Title search |
| Reason Codes | Supported |
| Returns / Exchanges | Supported |
| Serialized Products | Supported |
| Store Level Pricing | Supported |
| Store Policies | Supported |
| Tax Exempt | Supported |
| Tax Override | Supported |
| Tax Rates | Supported |
| Till Management | Partially supported. Only the Current Cash Drawer deep link works offline. |
| Void Cart | Supported |
| Add on Products | Not Supported |
| Alterations | Not Supported |
| Associate Analytics / Dashboard | Not Supported |
| Clearance Products | Not Supported |
| Clienteling | Not Supported. Clienteling data is not stored on the iPad. |
| Coupons / Promos | Supported |
| Credit Card Transactions with Tap To Pay | Not Supported |
| Custom Products | Not Supported |
| Email Receipt | Not Supported |
| Gift Cards | Not Supported |
| Inventory Management | Not Supported |
| Loyalty | Not Supported |
| Misc. Tender | Not Supported |
| Online Orders | Not Supported |
| Order History | Not Supported. POS app does not store order details on the iPad |
| Product Bundles | Not Supported |
| Product Price Range | Not Supported |
| Product Recommendations | Not Supported |
| Product Reviews | Not Supported |
| Product Stock Overview | Not Supported |
| Quotes | Not Supported |
| Restocking Fee | Not Supported |
| Safe Management | Not Supported |
| Store Close / Bank Deposit | Not Supported |
| Suspend Cart | Not Supported |
| Till / Drawer History | Not Supported |
| Voice Search | Not Supported |