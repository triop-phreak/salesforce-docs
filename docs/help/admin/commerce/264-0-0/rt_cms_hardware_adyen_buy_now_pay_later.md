---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ff0f83559cb377ce6fed2841d9082055c369916999c29558955462dc428c2b
title: Adyen - Buy Now Pay Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_adyen_buy_now_pay_later.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_adyen_buy_now_pay_later.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 621a16c8b611a571d7d820a66f0081e25086325b9a7553a72c79dafa1ada5e11
description: Use Point of Sale (POS) app and Adyen terminals to accept Affirm payments, offering customers a Buy Now, Pay Later option.
products:
  - Commerce
release: "264"
---
# Adyen - Buy Now Pay Later

Use Point of Sale (POS) app and Adyen terminals to accept Affirm payments, offering customers a Buy Now, Pay Later option.

Prerequisites:

- Modern POS App Build: 5.12.2 or later
- Platform Support: iPhone & iPad
- Offline Support: yes
- Payment Gateway: Integration with Adyen to accept a payment

During the payment process, the Adyen terminal will present the Affirm QR code if the customer wants to pay later for their purchase. Users will scan the QR code from their personal device and it opens the affirm pay flow in their device's browser.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Afterpay can be added if turned on by Adyen.

## Configure Payment Methods at Merchant Account level

1. Log in to your Adyen console.
2. Select **Accounts > Payment Methods**.
3. Select **Add Payment Method** in the top right corner.
4. Look for “**Affirm**,” select the checkbox, and select submit.

## Configure Payment at Store and Terminal level

Adyen's support team needs to assist you in enabling payment methods at the store and terminal levels.

## Update the Configuration on the Terminal

1. Enter **9** and **O**.
2. Enter the admin key for the terminal
3. Select **Config**.
4. Select **Update**.

## POS Application Flow

This feature is used by a store associate during checkout if a customer wants to use their QR code wallet app to pay for the items in-store.

### Checkout

The associate clicks on the card option on the POS cart screen to complete the checkout. It initiates the transaction on the Adyen payment terminal and the customer sees a scan button for them to select the payment methods.![A message in the POS app telling the user to present their card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pay_later_checkout_card.png)![A message on the Ayden terminal to insert or swipe card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_scan_card_ayden.png)![A message in the Ayden terminal to select the ayment wallet.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pay_later_select_wallet.png)

After the user selects the Affirm option, the terminal with present the QR code to start the payment flow. ![A QR code in the ayden terminal that starts the payment flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_qr_code_pay_later.png)

If the user scans the QR code using their device's camera, the device prompts to open the Affirm link in the browser.![A push message at the topof the screen prompting you to tap it and open affirm.com in Safari.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_open_affirm_qr_code.png)

After payment is completed in the device’s browser, the Adyen terminal is updated with transaction approval and an order is placed.![The POS app on an IOS device with a successful transaction message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_approved_transaction_ios.png)

### Returns

The associate can initiate the return of Affirm orders from the POS app and Adyen or Affirm manages the refund to the customer.