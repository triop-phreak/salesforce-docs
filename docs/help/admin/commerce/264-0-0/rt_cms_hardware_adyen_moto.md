---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41d6a8fdb24b3135cd0d41b3419c7aafee543a6b9a02f5881b8f095b40af1122
title: Adyen Mail Order Telephone Order (MOTO)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_adyen_moto.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_adyen_moto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f98a100bcbd50413a4e0d1a748f7794269c05e5ce7d165941f6e38c20fd13d
description: Process mail and telephone orders with the Point of Sale (POS) app and Adyen terminals.
products:
  - Commerce
release: "264"
---
# Adyen Mail Order Telephone Order (MOTO)

Process mail and telephone orders with the Point of Sale (POS) app and Adyen terminals.

Prerequisites:

- Modern POS App Build: 6.5.3 or later\*
- Platform Support: iPhone & iPad
- Offline Support: yes
- Payment Gateway: Integration with Adyen to accept a payment

Employees enter card information manually on Adyen payment terminals. To pay, enter your credit card number, expiry date, and CVV in the Ayden terminal. The associate then enters the information to finish the transaction.

## Update the Ayden Configuration on the Terminal

The Adyen support team needs to assist you in enabling MOTO at both store and terminal levels. After it's enabled, you can update the configuration on the terminal.

1. Enter "**9**" and “**O**.”
2. Enter the admin key for the terminal.
3. Select **Config**.
4. Select **Update**.

## Turn on Payment Gateway Settings in Point of Sale CMS

1. Go to **Integration > Payment Gateways**
2. Select the previously created Adyen payment gateway or create an Adyen payment gateway.
3. Turn on the **MOTO** checkbox. ![The MOTO checkbox selected in the CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_moto_checkbox.png)
4. Select **Save** in the top right corner.

## Known Issues and Restrictions

This feature can only be enabled from a multi tender flow. See this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.") for how to turn on multi tender in the POS app.

## POS App Flow

This feature allows a store associate to manually enter a customer's credit card details on the Adyen terminal during checkout if those details are provided over the phone or via email.

## Checkout

If an associate adds a credit card payment on the multitender screen, they can turn on the switch for remote sales. This will start the transaction on the Adyen payment terminal, allowing the associate to enter the credit card number, expiration date, and CVV.![Payment startng in the Ayden terminal in the POS App on an iOS device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_checkout_pos_ios.png)![Entering the card number on a Verifone device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_card_number.png)![Entering the card's expiry date in the Ayden terminal on a Verifone device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_expiry_date.png)![Entering the CVV number in Yden Terminal on a Verifone device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_cvc_ayden.png)

If the associate enters all details, the terminal authorizes the transaction and order is placed. ![Payment Approval message on the Verifone device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_ayden_approved.png)![An order approval notice in the POS app on an iOS device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cm_hardware_ayden_approved_pos.png)