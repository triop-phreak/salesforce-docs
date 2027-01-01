---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f56cea9cd75168abadb5a1a5b0e48a5268da2926837d8523e8b600010bd995be
title: Add Klarna as a Payment Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_add_klarna_to_payments_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_add_klarna_to_payments_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd231b922cbfc12d67436944fd085c1f5f4b259a635b2d90a9659549f2eb1b56
description: Commerce Payments now supports Klarna as a Multi-step payment option. You can offer shoppers the option to buy now and pay later. The Klarna payment option makes it convenient for shoppers to purchase items in all price ranges.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Klarna as a Payment Option

Commerce Payments now supports Klarna as a Multi-step payment option. You can offer shoppers the option to buy now and pay later. The Klarna payment option makes it convenient for shoppers to purchase items in all price ranges.

How: Klarna is a feature of Stripe and uses your Stripe merchant account for payment processing. You can add Klarna as a payment option in Business Manager. Select **Merchant Tools** | **Ordering** | **Commerce Payments**. Edit an existing Payment Zone assignment or create a Payment Zone assignment and select the Klarna Payments option.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Note: Commerce Payments is built with Storefront Reference Architecture (SFRA) back-end and front-end components. To use Commerce Payments, your Salesforce Support team must enable the Salesforce Payments feature switch in Business Manager.