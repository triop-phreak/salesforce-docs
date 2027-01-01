---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 572872d38cf0cc13dc97fbaab79c69055c7c1ec9aefd8226ce947cefe1a13b8a
title: Ayden QR Code Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_ayden_qr_code_pay.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_qr_code_pay.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e52f2d44076895c931632f5ea8dfdb07ccbf49ba104088b417f36f99a37ffae4
description: Enable your customers to complete in-store payments quickly and securely with their preferred QR code wallet apps via Adyen. The Point of Sale (POS) app supports payments through AliPay and WeChat Pay.
products:
  - Commerce
release: "264"
---
# Ayden QR Code Payments

Enable your customers to complete in-store payments quickly and securely with their preferred QR code wallet apps via Adyen. The Point of Sale (POS) app supports payments through AliPay and WeChat Pay.

Prerequisites:

- Modern POS App Build: 5.12.2 or greater\*
- Platform Support: iPhone & iPad
- Offline Support: Yes
- Payment Gateway: Integration with [Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&release=264.0.0&type=5 "You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale.") to accept a payment
- Test Cards: To test contactless payments, you must use a card version of 2.4 or newer.

\* Adyen AMS1 and M450 terminals are supported for app builds 10.5.1 and later.

During the payment process, the Adyen terminal and the wallet app communicate via a QR code. Store associates can utilize this feature during checkout when customers choose to pay using their QR code wallet apps.

Currently, the supported payment methods include:

- AliPay\*
- WeChat Pay

Adyen directly enables QR code payments. You don't need to add specific supported tenders in Point of Sale CMS.

## Configure Payment Methods at Merchant Account level

1. Log in to your Adyen console.
2. Select **Accounts > Payment Methods**.
3. Select **Add Payment Method** in the top right corner.
4. Look up “**AliPay**” or “**WeChat Pay**” and select their checkbox.
5. Select **Submit**.

## Configure and Update Payment at Store and Terminal level

Adyen support team needs to assist you in turning on payment methods at the store and terminal levels.

To update the configuration on Ayden terminals:

1. Enter **9** and **O**.
2. Enter the admin key for the terminal.
3. Select **Config**.
4. Select **Update**.

## POS App Flow

On the app, click on the card option on the POS cart screen to complete the checkout. ![A message in the POS app telling the user to present their card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pay_later_checkout_card.png)

This initiates the transaction on the Adyen payment terminal, and you’ll see a scan button to select their payment methods.![A message on the Ayden terminal to insert or swipe card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_scan_card_ayden.png)![A message in the Ayden terminal to select the ayment wallet.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pay_later_select_wallet.png)

After the customer selects the wallet, the terminal with present the QR code for payment.![A QR code in the ayden terminal that starts the payment flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_qr_code_pay_later.png)

When the user selects **Scan QRcode** with the wallet app, the transaction is approved. ![The approval screen in the Ayden terminal after the user scans an QR code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_approve_qr_scan.png)

The order is placed, and the POS app shows the **Order Confirmation** screen. You’ll see options to print or email your receipt. ![The POS app on an IOS device with a successful transaction message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_approved_transaction_ios.png)