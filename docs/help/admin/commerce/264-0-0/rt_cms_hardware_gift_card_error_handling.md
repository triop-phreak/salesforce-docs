---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6145acba29f4e02b67e9786920f0dec20c90350ff66492746fb98a1b32c59a27
title: Understand Gift Card Error Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_gift_card_error_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_gift_card_error_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31617c991dd677ff0134deadb3a06cfa2d013ce1a5c4a903d3f79bba9fe59d0a
description: The Point of Sale (POS) app provides error handling for failed gift card transactions, so store associates know what actions to take.
products:
  - Commerce
release: "264"
---
# Understand Gift Card Error Handling

The Point of Sale (POS) app provides error handling for failed gift card transactions, so store associates know what actions to take.

It's possible that order failures or gift card transaction failures can occur. This section addresses how the POS app handled such failure scenarios and what actions are needed from the store associate.

## POS App

If an associate goes to the Pending Orders page, they can see two more sections: **Gift Card Verification Pending Orders** and **Gift Card Reversal Pending Orders**.![The POS app showing failed gift card orders.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_failed_order_pos.png)

## Gift Card Verification Pending Orders

Orders appear here if the status of the gift card transaction is unknown. This occurs if the app didn't receive the transaction response from the terminal due to the app closing or the terminal connection being lost.

The gift card transaction status is automatically ‌verified after the completion of a credit card payment. The store associate can also ‌manually trigger the verification call on the pending orders page.

If the status of the gift card transaction is successful, it will move to the 'Gift Card Reversal Pending Orders' section to be reverted.

## Gift Card Reversal Pending Orders

Orders will appear here if the order has a successful gift card transaction but the final order submission was unsuccessful. These successful gift card transactions shall be manually reverted by the store associate before the orders can be synced. Ideally, the gift card reversion can occur within 24 hours of the original transaction.

After the gift card transaction has been reverted, the order will become a pending order and be synced after the next order submission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note In case the revert is unsuccessful, the gift card transaction needs to be settled by the merchant manually at a later time. Revert can be unsuccessful due to no network connection or the revert request occurring outside of the 24-hour revert window.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Cards that have been deactivated after a failed activation transaction are unusable. They shall be discarded or reset by the gift card provider.

## CMS Failed Order Report

All failed orders with gift card transactions will be reported in the CMS Failed Order Report. These orders fall into two categories: orders with gift cards as products and orders with gift cards as tenders.

## Gift Card as Product

Purchasing a new gift card, loading a balance onto an existing gift card, and cashing out a gift card are considered 'Gift Card as Product' transactions. These transactions can be viewed in the Failed Order Report by filtering by **Failure Type > Product (Gift Cards).**![The Failed Orders Report screen in Point of Sale CMS showing the failure type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_failed_gift_card_product_order.png)

Each line item in the table represents one gift card transaction. Each transaction includes the Adyen PSP Reference ID of the original transaction and the revert status. For ‌transactions where the revert transaction failed, it'll be labeled with "**Reversal Failure**" and requires manual review. Next are examples of the gift card as product transaction with a successful revert and an unsuccessful revert.

![A failed gift card product order that needs review.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_failed_card_product_review.png)

## Gift Card as Tender

Paying with a gift card and refunding to a gift card are considered 'Gift Card as Tender' transactions. These transactions can be viewed in the Failed Order Report by filtering by **Failure Type > Tender and Payment Tender Method > Gift Card**. The line item entries are the same as Gift Card as Product with PSP Reference and revert status.

![The Failed Order Report screen in Point of Sale CMS, with Gift Card selected as a payment tender method.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_payment_tender_failed_gift_card.png)