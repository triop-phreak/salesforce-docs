---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c317ccf56306b6171759a231df4e5e0003eb9fa24e5c5e014ed7d5a159c0624a
title: Managing Tariff Surcharges in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_tariff_surcharges.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32350d03eb87ac79f58ee3ecc73ba65089e4af963dddffc8cadbf7e03ef03d21
description: Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax.
products:
  - Commerce
release: "264"
---
# Managing Tariff Surcharges in Point of Sale

Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax.

Merchants can configure a tariff percentage to apply at the order level during checkout. For example, a 10% tariff on a $50 order adds $5, making the total $55.

After checkout, the tariff details are recorded in the Transaction Logs (TLogs), including:

- tariffAmount – The total tariff applied to the order.
- tariffPercentage – The percentage used for the tariff calculation.

For full returns, the entire tariff amount is refunded. For example, returning a $50 order with a $5 tariff results in a $55 refund to the customer. For partial returns, the tariff is refunded proportionally based on the value of the returned item. For example, returning a $25 item from a $50 order with a $5 tariff results in a $27.50 refund, which includes a $2.50 tariff refund.

For exchanges, the tariff from the original order is refunded, and a new tariff is applied based on the replacement item. For example, exchanging a $25 item for a $30 item results in a $27.50 refund ($25 + $2.50 tariff) and applies a new $3 tariff (10% of $30) to the new item.

This feature is available on iPads and iPhones for app builds 11.1.1 and later. This feature is supported in offline mode only for sales transactions.

## Known Issues & Restrictions

- For offline returns, tariffs can't be refunded because the POS doesn't have access to the tariff amounts paid at the time of purchase. If needed, store associates can apply a manual price override.
- For online returns without a receipt, tariffs aren't refunded.
- For online returns with a receipt, the tariff percentage used for the refund is based on the rate applied at the time of purchase, not the current rate configured in CMS.

- **[Configure Tariff Rates in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_configure.htm&release=264.0.0&type=5)**  
    Set a percentage-based tariff rate in Point of Sale CMS to apply at the order level during checkout.
- **[Print Tariff Surcharges on Receipts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_print.htm&release=264.0.0&type=5)**  
    Configure Point of Sale CMS to show tariff surcharges on printed receipts.

#### See Also

- [_Salesforce Help:_ Configure Tariff Rates in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_configure.htm&release=264.0.0&type=5 "Set a percentage-based tariff rate in Point of Sale CMS to apply at the order level during checkout.")
- [_Salesforce Help:_ Print Tariff Surcharges on Receipts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_print.htm&release=264.0.0&type=5 "Configure Point of Sale CMS to show tariff surcharges on printed receipts.")