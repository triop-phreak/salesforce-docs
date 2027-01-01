---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d213f48319ae89e01b2741b2df02b20432c8790910f0c6d8d0e3ad7102df71c
title: Types of Email & Print Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_templates_email_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_email_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4889493f93d79588461d934363d0eb96d810d85aa4cc0682efd2b71c045a7758
description: Discover the various types of Point of Sale email templates and learn how to generate each one efficiently. Tailored for retail professionals, these templates streamline communication, ensuring messages are consistent and effective.
products:
  - Commerce
release: "264"
---
# Types of Email & Print Templates

Discover the various types of Point of Sale email templates and learn how to generate each one efficiently. Tailored for retail professionals, these templates streamline communication, ensuring messages are consistent and effective.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note You can only have one template saved for each type of template, that is, you can't have two Order Print Receipt templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Automatic Customer Order Confirmation, Customer Order Confirmation, Order Print Receipt, Order Refund Confirmation, and Transaction Receipt templates support displaying product bundle children as a nested group under the bundle line. See [Configure Email and Print Templates to Show Product Bundle Children](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_email_bundle_children.htm&release=264.0.0&type=5 "Set up email and print templates to show the individual items in a product bundle.").

## Automatic Customer Order Confirmation

This email is automatically sent after the completion of an order.

## Customer Order Confirmation

This template has been deprecated. It is recommended to use the Transaction Receipt template.

## Gift Receipt

This email is sent when a customer purchases a gift and wants a gift receipt. It is sent when the store associate toggles the Gift Receipt feature on the order confirmation screen in the app. The customer must enter an email address and then click **SEND**.

## Order Print Receipt

This receipt is printed when a customer completes a purchase. It is printed when the store associate clicks on Print Receipt on the order confirmation screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Though similar to Transaction Receipt, Order Print Receipt differs because it is only printed on an A4 printer while Transaction Receipt is exclusively used for emails.

## Order Refund Confirmation

This template has been deprecated. It is recommended to use the Transaction Receipt template.

## Share Cart

This email is used when the user clicks the share icon on the cart page on the POS app. To send the email, click on the share icon in the header of checkout page. Then enter an email address, add an email subject (optional), and click **Share**.

- Add a product to the cart.
- Click the share icon in the top right.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Share Cart app config setting must be enabled.

## Share Collection

This email is used to share a collection created in the store associate app. To send the email, similar to Share Cart, select a collection, and click the share icon in the page header.

1. Go to Collections (**Engagement** > **Collections**).
2. Create a collection.
3. Click the Share icon.

## Share Quote

This email is used when a customer receives a quote. To send the email, click on **QUOTE** on the saved cart page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The EnableQuoteOnSavedCart app config setting must be enabled. For more information about Share Quote, see [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.").

## Share Payment Link

This email is used to complete a pay-by-link purchase. The customer is sent an email that includes the payment link and expiry date.

A default email template for the payment link is saved in the Point of Sale system. The Backend uses this default email template for the payment link email.

1. The user does not need to configure it manually for each merchant.
2. Store property “dispatch.from.email.address” must be configured.

For instructions on how to configure, see [Point of Sale Pay by Link (PBL) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&release=264.0.0&type=5 "Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals.").

1. Add a product to the cart.
2. Send the pay-by-link to the customer.
3. Have the customer complete the payment step.

## Transaction Receipt

This email is used to send an email confirmation for POS transactions (Sale, Return, and Exchange transactions). It is sent when the order is placed and the store associate clicks on **SEND** on the order confirmation screen in the app after the customer has entered their email address.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note POS App printed paper receipts follow this same model of transaction-level printing.

Transaction Receipt template generates email confirmation with data and information at the transaction level. It doesn't mix data across transactions for any particular order.

Sale, Return 1, Return 2, and Return 3 for an order are all considered separate transactions. Email confirmation for each transaction will strictly show the view from that transaction perspective only.

- **Successful Order or Transaction Confirmation** - Information related to that particular sale transaction or return or exchange transaction is generated and sent via email.
- ****Order History** > **Particular Order** \> **Receipt Options screen**** - Information related to all transactions (if there were more than one, for example, Sale, Returns, and Exchanges for that order) is sent in the email but with clear demarcations so that individual transactions are listed and exact picture for each transaction is available to the customer.
- **Legacy Customer Order Confirmation & Order Refund Confirmation** templates have to be configured separately. Legacy Refund Confirmation template would combine all the returns executed for a particular order and send the consolidated picture from Return 1, Return 2, Return 3... in one email. There is no way to generate an email receipt showing all transactions in chronological order to from Sale to Return 1, 2, 3.

## Purchase Order Receipt

This email is sent for purchase orders. See [Add Purchase Orders](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_purchase_order.htm&release=264.0.0&type=5 "Point of Sale's Purchase Order (PO) features ‌enable merchants to manage inventory, track purchases, and arrange timely delivery of goods. They provide a record of transactions and help streamline the procurement process by outlining the terms and conditions of the purchase. Merchants may use POs to communicate their specific requirements to suppliers, including product details, delivery dates, and pricing agreements.").

## Return to Vendor Transfer

This email is used when inventory is returned to the vendor. For more information on this feature, see [Manage Return to Vendor Transfers in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse."). The email is automatically sent when the corresponding event happens.

## Store to Store Transfer

This email is used when inventory is transferred from one store to another. For more information on this feature, please read [Manage Store to Store Inventory Transfers in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands."). The email is automatically sent when the corresponding event happens.

## Report Generated Notification Email

This email is automatically sent to the user who requested a downloadable report, such as the Inventory Overview and Bucket Adjustment report, when the report is ready. The email includes the report details, a link to download the report, and a link to view all generated reports. The download link expires after 7 days.

To make sure that users receive the email, create a Report Generated Notification Email template, and set its From address to an email address or domain that's verified in **Integrations** | **Email Integration**. See [Verify Domain or Email Identities](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5 "Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.").

If your merchant doesn't have a Report Generated Notification Email template, Point of Sale uses a default template and sends the email from insights@predictspring.com. Because this address isn't a verified identity for your merchant, users can't always receive the email.

To view and download generated reports, go to **Reporting and Analytics** | **Download Center**.

## EJ Print View

Point of Sale uses one of these templates to create the EJ Print receipt:

- Transaction Print Receipt: Enable store setting "enableTransactionPrintReceiptForEJ" to use the Transaction Print receipt template for the EJ print view.
    1. In CMS, go to Store Management > Store Settings > Print Receipts.
    2. Toggle enableTransactionPrintReceiptForEJ to active.
    3. Click SAVE.If the setting is enabled and there is no configured Transaction Print receipt template for the merchant then Point of Sale uses the default Transaction Print receipt to render EJ Print Receipt.
- Order Print Receipt: Point of Sale uses "Order Print receipt" for the EJ Print view if the "enableTransactionPrintReceiptForEJ" property isn't enabled for the merchant.
    
    If the "Order Print receipt" template isn't configured for the merchant, the Point of Sale uses "Customer Order Confirmation" (SALE or EXCHANGE transaction) and "Order Refund Confirmation"(REFUND transaction) template as a fallback.

If any of these templates aren't configured for the merchant, then the EJ Print Receipt won't be generated.