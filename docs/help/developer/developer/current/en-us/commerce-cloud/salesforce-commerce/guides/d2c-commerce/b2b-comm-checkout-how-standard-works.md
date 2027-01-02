---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae5e0fff0eddf1c52fc2366f44e5aafcab714ffd5bb0c509fb48af98de90cc1d
title: How Standard B2B Commerce Checkout Works
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-comm-checkout-how-standard-works.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-how-standard-works.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10ee66694c91fc0ad9ae9f09bb2d41ed45f2202fad73b535076c7a894dab013f
products:
  - B2B Commerce
---
# How Standard B2B Commerce Checkout Works

Learn how the standard B2B Commerce checkout process works using Commerce APIs. Checkout runs through a series of steps, each triggering background calculators based on cart status and available information:

The steps include:

1. Add to Cart

   - If `CartStatus=ACTIVE`. This runs the Pricing and Promotions calculator.
   - If `CartStatus=CHECKOUT`. This runs the Pricing, Promotion, and Inventory calculator.
     - If shipping address is present/selected, then Shipping and Tax calculators are also executed.

2. Start Checkout

   - Use the PUT Checkout API.
   - This checks if there’s an existing Checkout Session and returns the same if found.
   - If no session exists, create a new Checkout Session and run Pricing, Promotion, and Inventory calculator. If the delivery address is present (registered user has an address saved), then it also runs Shipping and Tax calculators.

3. Enter contact information (Only for Guest User)

   - Add contact information such as phone number or email using the PATCH Checkout API for a headless use case, but it must be done after a checkout session is created.

4. Enter Delivery Information

   - Use the PATCH Checkout API to update contact and delivery information.
   - If the delivery information wasn't available prior to this or there's a change in the address, this triggers Tax and Shipping calculators.
   - Even if shipping is turned off, an address is required for tax calculation. In such a case, adding an address triggers only the Tax calculator.

5. Select shipping method (If shipping is enabled).
6. Process Payment – Captures payment authorization.
7. Place Order – Validates and creates the order.
