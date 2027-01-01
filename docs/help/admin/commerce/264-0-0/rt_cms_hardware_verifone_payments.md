---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dad54b25212ad1d39c141f0c6ce69de09c8c9100297cfff81bf593f30f6488aa
title: Verifone Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_verifone_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97ff46bebda203faa7cc14f2f294e2b522b0bf8d0141799d4bb7aec399de0fe2
description: Perform a sale using a Verifone Payments terminal integrated with Point of Sale.
products:
  - Commerce
release: "264"
---
# Verifone Payments

Perform a sale using a Verifone Payments terminal integrated with Point of Sale.

## Payment Using Card Option in Cart Screen

The Credit Card option in the Unified Cart screen allows one to initiate a payment for the order using the connected Verifone Payments terminal. If there's no connected Verifone Payments terminal available for payment, the POS app provides an option to directly go to the device manager screen to connect to a new terminal.

If paying using a credit card, Verifone Payments terminals start an authorization and then payment capture while performing the payment. The POS app will show an alert asking to present the card on the terminal![The Present a Card alert showing in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_payment_present_card.png)

The terminal also prompts with a message to present the card.![The payment terminal telling you to insert, tap, or swipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_e285_admin_pass.png)

After presenting the card, authorization is performed. Wait for the confirmation screen.![A charge's approval shown on the payment terminal screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_e285_auth_succ.png)

After the authorization is complete, the capture payment starts. Both the POS app and terminal show the status of the capture process. Wait for the confirmation screen to show.![The capturing payment screen in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_capture_pay.png)![The Present a Card alert showing in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_payment_present_card.png)![A charge's approval shown on the payment terminal screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_e285_auth_succ.png)

After both authorization and payment go through, the POS shows the order confirmation screen.![The payment confirmation screen in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_confirm_pay_verifone.png)

## Card Payment in Multi-Tender Screen

Card payment is one of the tender options on the multitender screen, and the user can combine card payments with other tender options.![Add a card to the POS App for multitender payments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_multitender_add_card.png)

If placing the order in multitender, the authorization capture for all the payments happens while submitting the order.![The POS app showing that it's taking payments from multiple tenders.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_caputure_multi_tenders.png)

After capture is completed, the POS shows the order confirmation screen.![The payment confirmation screen in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_confirm_pay_verifone.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If processing returns for orders paid with a debit card, it is required to present and enter the card details to initiate the refund.

## Authorization Capture Failure

In both multitender and unified carts, if the payment authorization fails, the app automatically cancels the sent authorization.![A Declined Payment message in the POS App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_auth_decline.png)![The Verifone terminal showing a voided charge.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_pay_void.png)

## Submit Order Failure

After processing the payment on the terminal, if the order submission fails, the app presents the option to start the refund flow from the POS app. This makes sure that the amount taken is returned to the user because the order wasn't placed successfully.![A Transaction Failed message in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_submit_orer_fail.png)![A Verifone terminal showing a refunded charge message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_e285_refunded.png)

After a refund is done successfully, the app refreshes the cart so the use can start the transaction again. In case of refund failure, the app shows the option to "**Retry**" the refund or "**Skip**" it. Retry starts the refund flow again and skipping it refreshes the cart.![A refund failed due to timeout message in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_refund_failed_verifone.png)

## Other Troubleshooting Tips

If the Verifone terminal screen is stuck due to network issues or other issues, the fallback solution is to reboot the terminal. This can occur if the line item display doesn't get cleared or if the screen shows "payment successfully captured" but remains stuck. Follow the**Troubleshooting > Terminal Reboot** section of [this article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payment_onboarding.htm&release=264.0.0&type=5 "This article goes over the onboarding steps for using the Verifone Payments terminals with Point of Sale.") to know how to reboot the terminal.