---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957567aef7358999ff9c17faf9bb7f931eb169f842354e2b8a7a0ea612e59e64
title: Adyen Payment Terminal Onboarding and Pairing to POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_connect_ayden_and_pos.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_connect_ayden_and_pos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 512c6b21cadeec265033a0d1898be8ca36f6385114b71ec055c31cf748ed4017
description: Set up Adyen terminals to connect to the Modern POS and process payments. Connect your Adyen terminal to Wi-Fi, board the device, and then pair it with the POS app.
products:
  - Commerce
release: "264"
---
# Adyen Payment Terminal Onboarding and Pairing to POS

Set up Adyen terminals to connect to the Modern POS and process payments. Connect your Adyen terminal to Wi-Fi, board the device, and then pair it with the POS app.

## The POS platform supports Adyen device models P400, V400, SFO1, and more.

For a full list of supported Adyen terminals, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers."). The steps covered in this article include pictures of the P400 Plus terminal. However, note that the interface is identical in the P400, V400, and M400 terminals.

## Prerequisites

- If you've yet to set up an Adyen and Point of Sale account, make sure your StoreIDs are the same for both accounts.
- If your Point of Sale account is live but you haven’t set up Adyen, make sure your Adyen StoreID is the same as your Point of Sale StoreID.
- If your Adyen account is live but you haven’t set up Point of Sale, make sure your Retail Cloud StoreID is the same as Adyen's StoreID.
- To test contactless payments, use a card version of 2.4 or newer.

- **[Configure Ayden Terminal for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_ayden_pos.htm&release=264.0.0&type=5)**  
    Connect an Adyen terminal to a network so you can board it and complete the pairing process with the Point of Sale (POS) app.
- **[Troubleshooting POS App Connection with Ayden Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_troubleshoot_ayden_connect.htm&release=264.0.0&type=5)**  
    Resolve POS connectivity issues with Adyen terminals by using these troubleshooting steps. Make sure ‌smooth transactions occur by addressing error messages, connection problems, and configuration issues.
- **[Ayden Terminal Known Issues and Restrictions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_terminal_known_issues.htm&release=264.0.0&type=5)**  
    Understand the limitations and known issues if using Adyen payments.