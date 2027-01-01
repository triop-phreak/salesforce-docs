---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 821e59189f3159c004650c3fa3473dff17cf2dc646d588e1b386a0760bad82e1
title: Miscellaneous Frequently Asked Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_gs_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_gs_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccddcf02490ecd2216306226aef4495c9bb8ca4c45fae0a5d0bebfd857b28daa
description: Find answers to questions about the general features and functions of Point of Sale.
products:
  - Commerce
release: "264"
---
# Miscellaneous Frequently Asked Questions

Find answers to questions about the general features and functions of Point of Sale.

## How many times a day can Point of Sale index our feed?

Most of our customers send us their product feed once a day, with incremental changes throughout the day via delta feed if needed, but we can import feeds every hour if needed.

## What feeds need to be passed to Point of Sale?

See [Required Data Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_required_feeds.htm&release=264.0.0&type=5 "Point of Sale includes a mobile search engine that is built for speed. To optimize the mobile experience for customers, Point of Sale uses data feeds. Customers benefit from a faster mobile search experience.")

## How can we display the site merch order on the app?

See [Display the Site Merch Order](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_site_merch_order.htm&release=264.0.0&type=5 "Point of Sale support two options for adding merchandising sort order to the product feed.")

## How can we ingest the business rules for search defined on the website?

See [Search Merchandising Rules and Synonym File Import](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_merchandising_rules.htm&release=264.0.0&type=5 "Import your search merchandising rules and synonym files through the category feed in Point of Sale CMS.")

## What are the supported Apple products and iOS versions?

We check by iOS versions and not by the device's model. Point of Sale is supports iOS 17.

## Are IP addresses required for register, terminal, and printer setup?

No, this is no longer a required field in the CMS. See [Point of Sale Registers](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_point_of_sale_registers.htm&release=264.0.0&type=5 "Configuring Point of Sale (POS) registers lets you track devices that run the Retail Cloud store app.").

## Is any IP address mandatory in the register setup when the store is operating with Static IP?

No, the IP address isn't mandatory.

## Does Point of Sale support backordering capabilities?

Yes, to enable backorders on the POS app:

1. In the product API, pass a backorder and its next available date attribute as customStrings and publish on the Product Detail Page (PDP).
2. In the inventory SPI, allow 0 online inventory fulfillment.
3. In the order SPI, process an online order and assign its backorder/fulfillment status based on inventory availability.

## Does Point of Sale support rebate capabilities?

While we don't offer an out-of-the-box (OOTB) solution, here are some options:

- You can make use of a customString or customText field to seamlessly integrate additional information into the PDP. We don't have the capability to display custom product fields on receipts.
- Alternatively, you have the option to set up a URL deep link that directs users to the merchant's rebate website. This allows customers to conveniently access and review available rebates.

## Does Point of Sale provide SOC Reports?

Yes. Contact Salesforce Customer Support for more information.

## Can products be returned if they're no longer in the product catalog?

Yes, to proceed with the return process lookup to CMS for order history. Return the items via a receipted lookup. The items should still be listed and you should be able to identify them with images.

## How does Point of Sale manage Network Time Protocols (NTP) with orders?

Point of Sale ensures accurate timing for order management through the use of Network Time Protocols (NTP). Here's how it works:

- Online Orders: The timestamp for each online order is captured as the Coordinated Universal Time (UTC) in milliseconds, directly from our server. This ensures that the timing for these orders is precise and consistent, regardless of the user's local time zone.
- Offline Orders: For orders processed offline, such as those made through an iOS device without an immediate internet connection, the timestamp is set at the moment the transaction is completed on the device. It's important to note that if the device's time has been manually adjusted by the user, the timestamp for the order will reflect this changed time. This means the recorded time for offline orders may vary based on the device's settings at the time of the transaction.

## What's the rolling cadence for support of the POS App?

The regression testing always occurs with the latest POS version. We don't perform back verification on older POS app versions. Our Backend strives to maintain backward compatibility with older POS app versions and warns if not achievable.

## What are the best practices for managing IP addresses for store devices like POS systems

For critical devices such as POS systems, it is recommended to use static IPs to make sure reliable reconnection to peripherals from previous sessions. However, if managing static IPs at scale becomes difficult, DHCP reservation can be used as an alternative, providing fixed IP addresses to devices while simplifying network management.