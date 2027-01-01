---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 098c04977695162189f642b9aca62f62679e90d91aec302949529af576e9d7ca
title: Returns & Exchanges POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_exchanges_pos_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_pos_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb0497dec98a27afaa335e8de05d3162e9c12333926ccd40648704058e474c9
description: Manage returns & exchanges in the POS App.
products:
  - Commerce
release: "264"
---
# Returns & Exchanges POS App Flow

Manage returns & exchanges in the POS App.

## Order Lookup

There are two ways to initiate the return and exchange process: by using the Returns and Exchanges deeplink to look up an order or by navigating to the Order History screen (available for app builds 10.5.1 and above).

**Order Lookup Via Order History**

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This option is available to all customers, regardless of whether Retail Cloud is used as the return controller. We are addressing this open issue, and a solution will be included in Modern POS Version 10.6.1 to prevent this from showing up for merchants who don't process returns through our platform.

If the edit order function is turned off, tap Start Return at the bottom of the screen. If the edit order function is turned on, tap More Options at the bottom of the screen, and then select Modify Order.

If the edit order function is enabled, tap More Options at the bottom of the screen, and then select Modify Order.

**Order Lookup Via Deeplink**

Using the Returns and Exchanges deeplink opens a UI where you can search for the order by scanning or manually entering the receipt number. If the customer doesn't have a receipt, you can initiate the No Receipt Return flow.

**Manually Entering Order Number**

If the barcode isn't present on the receipt or isn't scanned for whatever reason you can manually enter the order number and click SEARCH.

**External Order Number**

For app builds 9.1.2 and greater, if an order receipt can't be found in Point of Sale's system, it can still be returned. Under the Receipt tab, scan the receipt or manually enter the order number.

Tap YES to continue, the remaining user flow matches No Receipt Returns (NRR). The entered receipt order number is reported to the transaction log and other downstream systems as OriginalMerchantOrderID.

**Lookup by Customer Info**

If the customer doesn't have a receipt, you can look up the order by the customer. Go to the "No Receipt" tab and click Search Customer.

**Lookup by Credit Card Info**

If the customer doesn't have a receipt but has the card used in the original transaction, go to the "No Receipt" tab and click Credit Card. The app prompts the terminal to swipe or insert the card to pull up orders placed with the respective card.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This is currently only supported with Adyen and Elavon terminals. For this to work with Adyen, make sure your Terminal Settings has 0 for the minimum transaction amount a terminal can accept. This can be set up in the Adyen Console by going to Terminal Settings > Payment Features > Transaction & MKE Limits > Min. Amount.

**Lookup by Order Info**

If the customer doesn't have a receipt, you can also use the product or register number or date range to pull up the order. Go to the "No Receipt" tab and click Search Orders.

**No Profile, No Card, No Receipt Return (NRR)**

If the customer doesn’t have a receipt and has no other means of pulling up an order, you can initiate a No Profile, No Card, No Receipt Return flow.

## Offline Order Lookup

We currently only support receipted returns or scan the product for No Receipt Return in offline mode.

## Order Details

Once you have located the order of interest, you can click through and see the list of items in the order that can be returned. Perform the following actions:

- Select an item to be returned by either scanning the product's GTIN or manually checking the box to the right of it.
- Then, you'll be prompted to select the reason for the return.
- You'll have the option to modify the quantity of the returned product by either scanning the product's GTIN again to increase it or manually select the quantity using the dropdown under "Return Qty".
- You'll notice the Refund Summary update at the bottom of the screen as you select items to be returned.
- Once the selections are finalized, click RETURN SELECTED PRODUCTS to load the items into the cart.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If there's another order being returned to the cart, you'll be asked to void the existing cart to proceed with the return of this order.

## Offline Order Details

Since we can't lookup order details in offline, the associate has to fill the order by scanning the items that the user wants to return and that is present in the receipt. Make sure to double-check. Upon scanning, the price on file for the scanned item is shown. You can choose to override that with the price you see on the receipt.

## Processing Returns & Exchanges

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note We currently support only exchanges of products of the same variant group.

A return item in the cart is indicated by the "Return" keyword.

If the merchant supports exchanges, an Exchange CTA that starts an exchange flow to select the product you want to exchange with.

Customers can also purchase other items along with this return. There are three flows possible here based on the final cart total:

- Zero Total: Customer doesn't have to pay any new amount. Select "Checkout" to proceed with placing the order.
- Positive Total: Customer has to pay the remaining amount that is not covered by the returned items. Select the preferred tender type to proceed with the payments.
- Negative Total: POS must return money back to the customer. Click "Return" and to show the list of options (determined by the Returns Policy configured in CMS) that the customer can choose from to get the money back. Choose one of the options and proceed to complete the transaction.

For app builds 10.2.1 or greater, if cash isn't a configured tender type for a register but is configured at the store level, users attempting to process a refund via cash encounter an error message indicating that cash refunds aren't available. They won’t be unable to select cash as a refund method and need to choose an alternative refund method.