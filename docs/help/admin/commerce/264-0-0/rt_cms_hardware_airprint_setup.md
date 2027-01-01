---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53f3ad66958b8e8eb1baf821b926e4fe42b5fe0b934110e599ee0c7de3ac2e8b
title: Configure Registers to Support AirPrint for Customer Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_airprint_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_airprint_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd79ba9b667999cc92e3ddcb2b30a1861abfc3ce9635a51d8541a00164fe2d7a
description: Turn on AirPrint and configure the Point of Sale platform so you can print different document types, including A4 documents, to conventional printers using AirPrint.
products:
  - Commerce
release: "264"
---
# Configure Registers to Support AirPrint for Customer Documents

Turn on AirPrint and configure the Point of Sale platform so you can print different document types, including A4 documents, to conventional printers using AirPrint.

You can print the following document types:

- Customer Quotes
- Order Receipts
- Return Receipts
- Refund Receipts
- Exchange Receipts
- Gift Receipts

You can only configure one receipt printer type at a time. By configuring AirPrint for the register, it blocks other types of peripheral printers from being discovered in the device menu.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If you're looking for contract printing, see this [article.](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&release=264.0.0&type=5 "The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app.")

1. In CMS, go to **Store Management > Registers**.
2. Select a store.
3. Select the pencil icon to the right of the register you want to turn on Airprinting. ![The pencil icons to the right of the registers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_turn_on_airprint.png)
4. Go to **Receipt Printer**, under **Model**, select **Print Using Airprint**. ![Selecting Print Using Airprint in the Receipt Printer section of the CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_select_airprint.png)
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Quit and reload the application to load ‌the new settings for the register. The specific device that you're printing to can be chosen at the time that you print the receipt.