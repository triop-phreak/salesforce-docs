---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e02ac49efc72c8de7320681f3d979e4e743ed3c9c0a7cff73f1d889d07d09961
title: Create and Find Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-create-and-find-orders.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-create-and-find-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 420130f60b00a442ec49beac40db1caeb3e92a05373049db49f9a0e175197dfc
products:
  - B2C Commerce
---
# Create and Find Orders

## Find an Order

An agent can search for an order by order number, customer number, the entire or a portion of the customer name, or the entire customer email. The agent must have permission to use Customer Service Center.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Ordering** > **Customer Service Center**.

2.  Select **Find an Order**.

3.  Enter the order number, customer number, the entire or a portion of the customer name, or the entire customer email.

4.  (optional) Apply a filter by clicking the filter icon to search by order number, customer number, customer name, product ID, creation date range or by attribute.

    **note:** Search for an order using order search attributes, such as currency code, coupon codes, order status. When you select the filter icon, the list of order search filters display in a slide-out panel.

5.  (optional) Apply a quick filter by clicking the filter icon next to the customer number or order status.

6.  To view order details, click the order number.

7.  To add a note to an order, click **Add Note**.

    **note:** Notes aren't visible on the order and are for the Customer Service Representative's reference only.

8.  To create an order, click **New Order**.

## Create an Order in CSC

An agent can create an order and set or change the order's customer. The agent must have permission to use Customer Service Center.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Ordering** > **Customer Service Center**.

    **note:** Customer Service Center doesn't support different locales in a single site. Product and pricing information display in the default locale. You can place a customer order in a locale-specific site from the storefront.

2.  Select **Create an Order**.

3.  Click **Set Customer**, enter a portion or all of the customer's name, select the customer, and click **Set Customer**.

    1.  To specify an unregistered customer, a customer name isn't entered. An unregistered customer doesn't have an email address.

        Customize your site before the basket is submitted if your orders:

        - Require an email address and a customer name wasn't entered
        - Require a customer name according to your business rules

    2.  To change the customer for the order, click the pen icon in the customer's area.

    3.  To find a customer, click **Search**.

    4.  To create an order for a guest, click **Guest Order**.

        A guest refers to an order that includes an email address but not a customer name.

    5.  To register a customer, click **Register**.

4.  In Bill To, click **Please Select**, and enter the name and address. Alternatively, click **New Address** and enter the information.

    Addresses that are in the address book have an icon next to them. Addresses that aren't in the address book don't have an icon.

5.  Enter the item ID, name. Or, click **Add Product**, enter a search term, specify the order to show the results, and select the item.

    The product details appear in the customer's preferred locale's language.

6.  Select the product variation or option, if applicable.

7.  Select the quantity. Note the availability of the item, including whether an item is on backorder or can be preordered.

8.  (Optional) To override the price of the item, click the price, and enter the new price and reason for the override.

9.  Select the shipping address. Specify the shipping address as the billing address, if applicable.

    **note:** In Business Manager, manually add or update the billing and address form fields with dropdown values appropriate for your state or province and country. See Customer Service Center Customizable Areas. To verify address information, use Shop API hooks to access third-party address validation services.

10. Select the shipping method.

    The list of applicable shipping methods is loaded in the customer's preferred locale. If a customer doesn't have a preferred locale, the site's locale is used.

11. (Optional) To ship an item in the order to a different address:

    1.  Drag the product to the area below the existing shipment.

    2.  If the quantity of the product you are dragging is greater than one, select the number of items to include in the new shipment and click **Move**.

    3.  Select the shipping address for the new shipment.

12. (Optional) To override the shipping price, click the price, and enter the new price and reason for the override.

13. (Optional) Enter a coupon code or a source code.

    Based on your configuration, the field accepts only source codes, only coupon codes, or both.

    **note:** Some development work can be done to accurately calculate and display the sales tax and other applicable taxes on the Basket page in Customer Service Center.

14. Click **Submit Order**.

15. Select the payment method, and enter the payment information. Pay the balance in a single payment, multiple payments, or multiple payment methods.

    You can't enter a zero payment amount without attaching a payment tender. A tender lets you use multiple payment types on the same order. For example, a shopper received an incorrect or damaged item, and a replacement item was sent to the shopper without more payment required. You can then handle the payment tender in one of two ways.

    - Apply a payment to the shopper's payment method with an amount of zero
    - Create a tender type. Then apply a zero payment to the new tender type. Make sure that the payment provider is aware of this tender type so that the order can be processed without an authorization or capture transaction.

16. To specify multiple payments or multiple payment methods, click **Add Payment**.

    **note:** Some development work is required for Payment Service Provider (PSP) integration to work properly in Customer Service Center. The Shop API interactions require code to connect Customer Service Center with the B2C Commerce PSP cartridge. See [Payment Service Provider](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-csc-psp.md).

    1.  On the Add Payment Method panel, select the payment type, enter the amount and information, and click**Save**.

        If the balance due isn't paid in full, you see an incomplete payment message, and the Add Payment panel reopens. The remaining balance displays in red font.

    2.  Select the second payment method and information, and click **Save**.

    3.  Continue selecting the payment methods until the entire amount is paid.

        If the order is still not paid in full, the remaining balance displays in red font. To make another payment, click **Add Payment.**

        **note:** To submit the order, use the Shop API hooks.

    4.  Click **Review Order**.

        To change shipping or billing information, or to add or delete items, click **Back**.

    5.  If done, click **Submit Order** to create the order.

        To delete a payment, click **Details** and then click the trash can to delete that payment method or amount. This situation can occur when the order is submitted but the payment balance isn't paid in full.

17. (Optional) To override the price of the entire order, click the price, and enter the new price and reason for the override.

18. (Optional) To remove a price override, click it.

## Create an Order with the Storefront

The agent can place an order for a registered customer using the storefront in Customer Service Center. The agent creates the order to 'browse on behalf of' the customer. The agent must have permission to use Customer Service Center.

1.  Select **_site_** > **Merchant Tools** > **Ordering** > **Customer Service Center**.

2.  Click **Find Customer**.

3.  To create a customer, click **Create Customer** and enter the required information.

4.  To find a customer, enter a portion of the customer's name.

5.  (optional) To filter by customer number, first name, last name, email, company name, or phone click the Filter icon.

6.  From the customer record, or have identified the customer record, click **Storefront**.

    A new tab opens with the agent logged in as the registered customer. The agent can navigate the storefront, add items to the basket, apply promotions and promotional codes, and complete the checkout process for the registered customer. The agent can't make manual price adjustments for items, orders, or shipping. Orders placed by an agent reflect Customer Service Center as the channel_type and the agent's name or login information. Instead, they can be included for reporting purposes. There are no out-of-the-box reporting capabilities in Customer Service Center.

    Customize the storefront session to indicate an agent-initiated session on behalf of the customer. For an unregistered customer, the agent creates a user account in Customer Service Center.

**important:** Be sure that the browser settings permit popups for this site.
