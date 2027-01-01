---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ad830ec9276c02a0b3a10109f67d51f5d4805675aa6cd9e8b1206e5b32168e
title: Credit Card with Manual Key Entry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_manual_card_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_manual_card_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0909aba01d7c1356df371fb7e0f175af0af3ac39d75b6e57589e8453af6d50aa
description: Enter credit card information manually via Adyen, Elavon and Verifone payment terminals using the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Credit Card with Manual Key Entry

Enter credit card information manually via Adyen, Elavon and Verifone payment terminals using the Point of Sale (POS) app.

In the payment process, the terminal presents the option to enter the credit card number and expiry date. The user then enters the details to complete the transaction.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This feature can only be enabled from the multitender flow. Refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.") for instructions on enabling multitender in the POS app.

## Prerequisites

- Modern POS App Builds:
    - Adyen: 6.4.2 or later
    - Elavon: 7.10.5 or later
    - Verifone Payments: 9.3.1
- Platform Support: iPhone & iPad
- Offline Support: yes
- Payment Gateway: integration with Adyen to accept a payment

## Configure Payment Terminals and Point of Sale CMS for Manual Key Entry

Turn on manual credit card entry in payment gateway settings so users can enter credit card information directly.

### Configure Ayden for Manual Key Entry

The Adyen support team can assist you in enabling the manual key entry feature at the store and terminal levels. Then, you'll need to update the configuration on the terminal

1. Enter "**9**" and “**O**”.
2. Enter the admin key for the terminal.
3. Select **Config**.
4. Select **Update**.

For Elavon and Verifone payments, no configuration changes are needed in the terminals.

### Configure Payment Gateway Settings in Point of Sale CMS

1. Go to **CMS > Integration > Payment Gateways**.
2. Select the previously created payment gateway or create payment gateway.
3. Turn on **Manual Credit Card Entry on Terminal**. ![The Ayden Terminal Payment Gateway Configuration page, with the Manual Credit Card Entry on Terminal setting turned off.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_manual_card_entry.png)
4. Select **Save** in the top right corner.

## Manually Enter a Credit Card in the POS App

Use the Point of Sale (POS) app during checkout whenever the payment terminal fails to obtain the card details from the card's chip or magnetic stripe. In that case, users can enter the credit card details manually on the terminal.

### Checkout

If the store associate adds a credit card tender on the multitender screen, they can turn on the switch for manual credit card entry. It initiates the transaction on the payment terminal and the customer sees an option to enter a credit card number. After the customer enters the card number and expiry date, the terminal asks for a signature. After the customer completes the signature, the terminal authorizes the transaction and the order is placed.![A window in the POS app for manually entering your credit card amount and turning on the Allow Manual Card Entry setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_checkout_manual_card_entry_pos_app.png)

### Adyen Terminal Screens

![Enter you card number in the AYden terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_screen_card_1.png)![Enter your card expiry date in the Ayden terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_term_screen_2.png)![Card approval message in the Ayden terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_term_screen_3.png)![Thank you message in Ayden terminal when you card is approved.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_ayden_term_screen_4.png)

### Elavon Terminal Screens

![Enter your account number on the Elavon terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_elavon_terminal_screen_1.png)![Elect hether you want to proceed on the terminal in English or in French.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_elavon_terminal_screen_2.png)![Enter your card's expriation date in the Elavon terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_elavon_terminal_screen_3.png)![Enter your card's CVV in the Elavon terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_elavon_screen_4.png)

### Verifone Terminals Screens

![A sale price showing on the Verifone terminal home screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_terminal_1.png)![Select whether the card is a credit card or private label in the Verifone terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_terminal_screen_2.png)![Enter the card's expriation date in the Verifone terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_terminal_screen_3.png)![A comnpleted manual card entry transaction in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_completed_man_card_order_pos.png)

## Additional Manual Key Entry Information

Learn additional information about Manual Credit Card Key Entry and how it interacts with Point of Sale.

### Verifone Payment Terminals

Turning on CVV prompting is configurable for SCA devices. The requirement for CVV or a signature depends on the processor. Verifone terminals don't enforce it, as transactions pass through Verifone's gateway, which doesn't provide approval based on this.