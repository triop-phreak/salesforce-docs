---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec3253a01c888ee7bba574fc4561d36422376ce8c368ac56141c830844bffed
title: Set Up and Configure Returns Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_set_up_and_configure_returns_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_set_up_and_configure_returns_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9fbf4238fd71d3d0de94f885d8a9eead471c69cd671a89fcc73a9fde2f42e3a
description: Configure store return policies for online and offline support in the Point of Sale app. You can create a policy for outlet stores and regular stores.
products:
  - Commerce
release: "264"
---
# Set Up and Configure Returns Policy

Configure store return policies for online and offline support in the Point of Sale app. You can create a policy for outlet stores and regular stores.

1. Go to **Store Management | Return Policy Configuration.**
2. To create a policy, click **Add Policy**.
3. To edit an existing policy, click **edit Policy**.
4. (Optional) To turn off all returns, turn on **Block Returns**.

For details about each setting, review these sections:

## General Settings

The supported store types are regular and outlet. If you support both store types, create separate policies for each one, as the system supports only one policy per store type. You can also specify whether your store supports cross-channel and add-on product returns.

If **Allow Manager Override** is on for any return policy settings, set up an active Manager Override Policy. By default, the POS app doesn't prompt for approvals. See Store Associate Approval Policies.

## Returns Window

Configure the maximum return days policy. This policy controls what happens when a customer returns an item outside the configured return period. A typical policy specifies that if a customer returns an item after 90 days, a refund is issued using a gift card. You can also specify settings for exchanges outside of the window, exchanges for Buy Online, Return In Store (BORIS) orders, manager approval and overrides, and refunds to prepaid cards.

## Cash Returns

Specify the maximum cash for returns and which tender to use if the price of the item exceeds this limit. For example, if a customer's return results in a refund of more than 100 dollars, issue cash for the first 100 dollars, and a gift card for the amount exceeding $100. You can also specify settings for manager approval and overrides.

## Credit Card Limits

Define the maximum amount allowed to refund to a credit card. Make sure the maximum credit amount you configure is that same value that your payment platform (for example, Adyen) uses.

## No Receipt Returns

Specify whether you support returns without a receipt, and also the tender to use for no receipt returns (NRR). See [No Profile, No Card, No Receipt Returns (NRR) in POS](https://csqa6sb1.help.sfdc.sh/s/articleView?id=commerce.rt_pos_returns_nrr_overview.htm&type=5). You can also specify settings for manager approval.

![Configure No Receipt Returns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_no_receipt_returns.png)

## Gift Card

If the return tender type is a gift card, the product ID indicates the gift card product SKU to use for returns.

## Store Credit

Issue refunds as a store credit for a future purchase. The settings support a custom NetSuite integration for the management of the store credits. For details, contact Salesforce Customer Support.

## Edit Order Policies

If a store associate edits an existing order, a customer can get a refund based on the configured policies. But the system skips the policies for edit order refunds. See [Edit Orders on POS App](https://csqa6sb1.help.sfdc.sh/s/articleView?id=commerce.rt_pos_orders_process_edit.htm&type=5).

## Return Tender Mapping

Control what type of tenders to use as substitutes instead of refunding the original tender. For example, if a customer returns items that they paid for using cash, the store associate can refund using a check. You can also specify settings for manager approval and overrides

## Refund Fees

Configure the refund fee types and labeling (for example Restocking - Restocking Fee). See [Supported Refund Fees](https://csqa6sb1.help.sfdc.sh/s/articleView?id=commerce.rt_cms_settings_supported_refund_fees.htm&type=5).

## Unreferenced Refunds

Allow refunds back to a card other than the one used for the original payment. Unreferenced refunds are also common in these scenarios:

- You're switching from a legacy payment gateway to a new one and no longer have access to the old gateway to process a referenced refund.
- You're using certain card providers, such as Interac in Canada, that don’t permit referenced refunds.
- You're using a payment gateway that can’t issue a referenced refund after a specific number of days or months.

The system requires the Purchase Date field for processing payments from Interac cards in Canada. Setting the wrong value here can cause refunds for payments made with Interac cards in Canada to fail. For all other cards, the purchase date field is optional. You can add multiple unreferenced policies as needed. Multiple unreferenced refund policies act as an ‘OR’ condition. If the transaction satisfies any policy, the system shows an unreferenced refund option.

The next sections show sample configurations for specific credit cards and payment providers.

## Interac Card Unreferenced Refund Configuration Example

![Interac Card Unreferenced Refund](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_adding_and_removing_multiple_unreferenced_policies.png)

## Elavon Only Example

![Elavon Debit Only Refund Policy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_allow_unreferenced_refunds.png)

## Unreferenced Refund Policy Configuration Only for Credit Card Example

![Allow Unreferenced Refunds for All cards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_unreferened_refunds_all_credit_cards.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If the Restrict unreferenced returns to a purchase date switch isn't enabled or if it's enabled but a date isn't set, then every return will be run as unreferenced.

## Unreferenced Refund Policy Configuration based on Card Type and Purchase Date Example

In this example, you can get a refund without mentioning the transaction. This is true for transactions that happened before 6/01/2021 at 1:29 PM and with a credit card that is one of the set types.![Unreferenced Refund Policy Configuration based on Card Type and Purchase Date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_allow_refunds_credit_cards_by_type.png)

## Unreferenced Refund Policy Configuration for Order Imported from External System

To create an unreferenced refund policy for external orders, go to **CMS > Store Settings > OMS > Advanced > Refund Mode for External Order**. If you choose to use an external system, the POS app completes the return process, but the actual refund is issued by the external system.

## Setting a Delay for Unreferenced Refund Capture in Adyen

Make sure to set a delay of 10 minutes for an unreferenced refund in your Adyen merchant account. This lets POS cancel the refund if the return order submission fails for some reason. This can be set up by contacting the Adyen support team. This setting is critical to avoid multiple refunds being made for the same customer in case of return order submission failure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If Allow Manager Override is turned on, make sure you have set up a Manager Override Policy that is also active to see it. Otherwise, no approvals will be prompted in the POS App. This can be found in Point of Sale CMS by going to **Store Management > Associates > Approval Policies Configuration**.

## Gift Receipt Refunds

Handle refunds for gift receipts. If you don’t turn this setting on, refunds for gift receipts follow your settings for unreferenced refunds.

1. To give customers the option to refund a gift receipt to a card other than the original purchaser’s credit card, turn on **Allow multiple refund options**.
2. For Eligible Refund Tender Type, select gift card, credit card, or both tender types.
3. Make sure the barcode on your print receipt layout for gifts and gift skus isn’t associated with a PS tag. If you associate a PS tag with the barcode component, the POS app can’t identify the return as a gift receipt. For gift receipts, see [Receipt Layout Editor](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt_edit.htm&type=5&language=en_US). For gift receipts at the SKU level, see [Set Up Gift Receipt at SKU-level](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_gift_at_sku.htm&type=5&language=en_US).