---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf00779d7afc5e84c5a6707b718cba93da78f5da47d874757a7288f05083c18
title: Show Net Subtotal in Cart Summary and Receipts in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_net_subtotal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_net_subtotal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3312ad50e77a6caacf8f8e918b3d5fba4044eba157a236f1843efa11e2efd033
description: Show the net subtotal (subtotal after discounts) in the summary sections across the POS app and in paper and email receipts. With CMS settings, control the display text for net subtotal and subtotal and decide to hide or show subtotal and net subtotal in the POS app.
products:
  - Commerce
release: "264"
---
# Show Net Subtotal in Cart Summary and Receipts in POS

Show the net subtotal (subtotal after discounts) in the summary sections across the POS app and in paper and email receipts. With CMS settings, control the display text for net subtotal and subtotal and decide to hide or show subtotal and net subtotal in the POS app.

- Modern POS App build: 7.9.5 and later
- Platform Support: iPad, iPhone
- Offline Support: Yes

1. Show net subtotal in summary and receipts.
    1. Go to **Modules** | **Cart**.
    2. Enable **Show Net Subtotal in Summary Section and Receipt**.
    3. Save your changes.
2. Show subtotal in summary and receipts.
    1. Go to **Modules** | **Cart**.
    2. Disable **Hide Subtotal**.
    3. Save your changes.
3. Change display text for net subtotal.
    1. Go to **Modules** | **Cart**.
    2. By default, the text used to show this value in POS App is Net Subtotal.
    3. Set title text in **Display Text for Net Subtotal**.
    4. Save your changes.
4. Change display text for subtotal.
    1. Go to **Modules** | **Cart**.
    2. By default, the text used to show this value in POS App is Subtotal.
    3. Set text in **Display Text for Subtotal**.
    4. Save your changes.
5. Change display text for receipts.
    1. Go to **Modules** | **Cart** | **TransactionTextSubstitutions**.
    2. Set **Subtotal Text** and **Net Subtotal Text** to display the in paper receipts.
        
        Epson Fiscal Receipts don’t show the Net Subtotal as the printer automatically adds the subtotal and deducts the discount provided to arrive at the total.
    3. Save your changes.
6. Set net subtotal display for e-receipts.
    1. Go to **Store Management** | **Email & Print Templates**.
    2. Select **Transaction Print Receipt** templates.
    3. Add the tag {net\_sub\_total} to display with other existing tags like subtotal, discount, total, etc.
        
        {net\_sub\_total}
        
        works only with transaction-based print receipts. Don’t add it to legacy order-based receipts.