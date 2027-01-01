---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a4724facb0019096861396812e43a3baa8b93300175823bdc9549ffa2c95a8
title: View Known Issues and Frequently Asked Questions (FAQs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_payment_issues_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_payment_issues_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 031d888b7ca84e62e6e0b55c93c5df406c54d296aa9d287ffe8bb464761a2664
description: Process gift cards with ease in Point of Sale by understanding the limitations and frequently asked questions.
products:
  - Commerce
release: "264"
---
# View Known Issues and Frequently Asked Questions (FAQs)

Process gift cards with ease in Point of Sale by understanding the limitations and frequently asked questions.

## Restrictions

- You can't purchase or adjust the balance of a gift card if editing an order.
- You can't buy a gift card using an existing gift card.
- Redeeming (cashing out) a gift card to the same gift card number is possible, but the value remain unchanged.
- If you attempt to use the swipe entry method for a gift card and a credit card is swiped instead, the payment may still go through.
- In a 1:N payment terminal setup, gift cards aren't checked automatically after a card payment on the same terminal.
- The app might indicate that the balance check operation timed out prematurely. However, the terminal still shows the check balance interface. To resolve this, select "**Cancel**" on the terminal and re-perform the balance check.
- Gift card cash-out values cannot be refunded to another gift card.

## Are virtual gift cards supported?

Yes, virtual gift cards are supported out of the box. We offer two methods for processing: card swipe on the terminal and manual entry through the POS app UI, which then completes the transaction via the terminal. Please note that the app cannot retrieve the next available gift card number from the terminal. Associates must refer to an external list to enter the gift card number in the UI.