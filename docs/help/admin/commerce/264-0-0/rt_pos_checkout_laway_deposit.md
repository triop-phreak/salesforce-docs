---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b79ee71d9ecc945838b5bf2a746dd4c12c26092fd91ff3f54d4f1506e52c7e0
title: Support Layaways & Deposits in POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_laway_deposit.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_laway_deposit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c65e1e7203947136d117fe93f107e27cd9ec1e67bac11596c45e1311e548694
description: "POS app supports partial payments/deposits while creating an order. An order is eligible for partial payments if it has online items. Partial payments can be done in two ways in the POS app: creating a layaway order and adding a deposit amount to an order. Only online orders define Layaway orders, while deposits can be a mix of in-store and online orders. The deposit must be more than the total of items in-store. If the deposit is less than 25% of the total for online purchases, a warning is shown."
products:
  - Commerce
release: "264"
---
# Support Layaways & Deposits in POS App

POS app supports partial payments/deposits while creating an order. An order is eligible for partial payments if it has online items. Partial payments can be done in two ways in the POS app: creating a layaway order and adding a deposit amount to an order. Only online orders define Layaway orders, while deposits can be a mix of in-store and online orders. The deposit must be more than the total of items in-store. If the deposit is less than 25% of the total for online purchases, a warning is shown.

- Modern POS App Build: 5.5.0 or greater
- Platform Support: iPad & iPhone
- Offline Support: No

1. Enable layaway in CMS.
    1. In CMS, go to **Store Management** | **Store Settings** | **OMS**.
    2. Expand **Advanced**.
    3. Enable **Alloy Layaway orders**.
    4. Save your changes.
2. Enable deposits in CMS.
    1. In CMS, go to **Store Management** | **Store Settings** | **Payment**.
    2. Expand **Advanced**.
    3. Enable **Allow Orders To Be Placed With Partial Payment/Deposits**.
    4. Save your changes.