---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c750348c810bcf3e85cb8b5cbbcb489b5b372ad86fd640737a52ad35e1c23c8
title: Apply Discounts and Price Corrections in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_checkout_apply_discounts_corrections.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_checkout_apply_discounts_corrections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc48f21888a7849bd00fe570a96575a546f8427a384a01f0551bad8b561ce54
description: Apply discounts and correct prices at checkout in the POS app. You can apply discounts, for example, to damaged items.
products:
  - Commerce
release: "264"
---
# Apply Discounts and Price Corrections in POS

Apply discounts and correct prices at checkout in the POS app. You can apply discounts, for example, to damaged items.

## Apply Item-Level Discounts and Price Corrections

1. To adjust prices at the item level, tap the pencil next to the item’s price in the cart.
2. To apply a discount, select **Discounts**.
3. Select the discount type (percentage or amount off) and enter the value, then tap **Confirm**.
    
    The cart reflects the new price of the item. If an approval policy is configured and the discount exceeds the [limits set in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_configure_discounts_corrections.htm&release=264.0.0&type=5 "Configure the Point of Sale settings and manager approval policies for discounts and price corrections before applying them in the POS app. You can also limit the changes that associates can make."), then the app requests approval at checkout (just before tendering).
4. To correct a price, select **Price Corrections**.
5. Enter the updated price, then tap **Confirm**.
    
    The corrected price shows in the cart line item.

## Apply Transaction-Level Discounts

1. To apply discounts at the order level, under Cart Options, tap **Discounts**.
2. Select the discount type (percentage or amount off) and enter the value.
3. Select the appropriate reason code.
4. To apply the discount, tap **Confirm**.
    
    The cart reflects the new total. If an approval policy is configured and the discount exceeds [limits set in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_configure_discounts_corrections.htm&release=264.0.0&type=5 "Configure the Point of Sale settings and manager approval policies for discounts and price corrections before applying them in the POS app. You can also limit the changes that associates can make."), then the app requests approval at checkout (just before tendering).

All details of the discount transaction (store ID, register ID, date/time, associate ID, total discount, and reason codes) are recorded in the [Electronic Journal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.") as a transaction type of “Transaction Discount”.