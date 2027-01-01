---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b34b95fc7881a7baaa03c1a0857f328b6d45166e9820c3d24f9344f66738fbc
title: Set Up Order Receipts for Mexico Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_mexico.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_mexico.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98cc134a76ed8360fa8246e8ad0e79e188b3ae9956ee51e7cff712a25f902c16
description: The Modern POS app supports Mexico's requirements when printing a receipt of a credit card transaction.
products:
  - Commerce
release: "264"
---
# Set Up Order Receipts for Mexico Requirements

The Modern POS app supports Mexico's requirements when printing a receipt of a credit card transaction.

- Modern POS App build: 7.11.5 or above
- Platform Support: iPhone & iPad
- Offline Support: No

These are the mandatory requirements for Mexico receipts.

- POS app will print the merchant receipt copy along with original order receipt for all credit card transactions. (partial paid by credit card, sale, return).
- Merchant copy will be printed only the first time when the order receipt/gift receipt is printed.
- POS app will print the declined credit card receipt copy whenever there is a credit card declined.
- Merchant copy should have an option for customer signature field based on credit card response returned by payment provider.

1. In CMS go to **Modules** | **POS**, scroll down to the receipt section.
2. Click **Receipt Configuration** and scroll down to “Setting section”.
3. Enable “Enable merchant copy Receipt” and “Enable declined card Receipt copy”.
4. Scroll up to the Text Fields section and enable “Show Merchant Copy” and "Show Card Holder copy text".
5. Enter the “card holder copy” text and “merchant copy” text which needs to be printed on the receipts.
6. Save the settings.

## POS App Behavior

The POS app behaves as follows for receipts configured to comply with Mexican requirements.

### Print Merchant Copy

After an order is placed, the POS app shows the thank you screen with options to print the receipt for the order. If the order was placed or returned with a credit card, on printing any type of receipt the app will first print the merchant copy and the order receipt.

This is a sample of a merchant copy. ![Merchant copy of an order receipt complying with Mexican requirements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_mexico_app_merch_copy.png)

### Print Declined Card Copy

When a credit card is declined, the POS app will show the message that the credit card has been declined and print the receipt copy of the declined transaction.

This is a sample of a declined credit card receipt copy.![Declined credit card order receipt complying with Mexican requirements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_receipts_mexico_app_decline_copy.png)

## Limitations

These limit apply to order receipts configured to comply with Mexican requirements.

- There's no way to print the merchant copy again from the order history screen.
- POS app will not prompt for any error or retry option if no printer is connected while printing the declined credit card receipt.
- 1:N printer topology is supported to print the declined credit card receipt.
- Merchant copy will only be printed for credit card orders (no other tender has support for merchant copy).