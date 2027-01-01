---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1769f5b16bace5653d4857d9011bd0eac9dcaf3ad053a5a3e03f6020ad2bdd
title: Suspend and Resume Carts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_process_suspend_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_suspend_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d4670686612d8c73be1ed8653ddab4375c4ecf872da0f8c9825e44f66386b0
description: The Point of Sale platform supports a feature that allows store associates to save a cart and resume and complete it later. By saving a cart, the totals, discounts, customer information (including shipping/billing addresses), and shipping methods will be put on pause until the associate chooses to resume it.
products:
  - Commerce
release: "264"
---
# Suspend and Resume Carts

The Point of Sale platform supports a feature that allows store associates to save a cart and resume and complete it later. By saving a cart, the totals, discounts, customer information (including shipping/billing addresses), and shipping methods will be put on pause until the associate chooses to resume it.

- Modern POS App build: 5.2.0 or above
- Platform Support: iPhone & iPad
- Offline Support: No

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This feature is similar to customer quote functionality, except that a quote is stored for its information and cannot be resumed. For more information, see [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.").

These are the cart properties that are supported in the suspend and resume process:

- Cart Products
- Cart Product Fulfillment types
- Delivery Dates (item level and order level)
- Pickup Dates (item level and order level)
- Order Notes (item level and order level)
- Sales attributions (item level and order level)
- Customer profile
- Billing Address
- Shipping Address
- Tax Exemption
- Item Level Discounts
- Transactions Discounts
- VAT
- Taxes
- Subtotal
- Total

To enable Suspend/Resume cart, turn on the app config flag in CMS for the particular app config:

1. Go to **Modules** | **Clienteling** in the App Config settings.
2. Find the setting SuspendCart.
3. Toggle on SuspendCart.
4. Configure the Saved Cart History deep link within CMS layouts that will take you to the suspend carts page. This can be done through the hamburger menu. For more information, refer to [Set Up a Hamburger Menu](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_hamburger_menu.htm&release=264.0.0&type=5 "Configure a hamburger menu in the POS app to access a wide range of features without cluttering the screen. This setup streamlines navigation, making it easier for users to find and use essential functions quickly."). Alternatively, you can add the deep link in a page layout.
5. Under Default Customer, you can set the type of customer in the deep link configuration.
    1. Select Current Customer to only display saved carts for the customer that is logged into the app.
    2. Select All Customers to search for saved carts for any customer. ![The CMS option to set deep links.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_settings.png)
6. If All Customers is selected, you can further configure the default search queries for store, associate, register, and date range.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Steps #5 and #6 are only available for app builds 8.10.1 and greater.

## Suspend (Manual & Auto)

At any point in the checkout process, prior to payment, a store associate can choose to suspend the cart that is currently active by tapping the Save for Later button at the bottom of the screen. For app builds 9.2.1 and above, the cart will automatically suspend when the store associate logs out of the app and it will record in the [electronic journal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.") as "SUSPEND SALE". Please note that auto-suspend is not supported while in offline mode.

![A POS app cart shows the save for later button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_1.png)

After tapping Save For Later, the application will send a request to the Point of Sale Backend to store the cart.

Note: For app builds 9.1.2 and above, store associates will have the option to assign a name to the cart exclusively for guests. However, if a customer is signed in, the cart will be identified using their full name.

![The POS app shows the dialog for naming a saved cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_2.png)

### Saved Carts Screen

In the app, the "Suspended Carts" screen maintains a list of the carts that store associates suspend. These are stored in the Point of Sale and can have a preset time limit after which they will expire and no longer be available.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

- From where you decided to put your suspended cart deep link, select that in order to go to the suspended cart screen.
- This will display all of the suspended carts with items and totals.
- If a profile was selected prior, the name of the customer will be listed in the top left.

![The POS app showed a list of saved carts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_3.png)

In the saved carts listing, there are different actions available to perform on the carts:

### Resuming Carts

When resuming, the stored cart information is used to create a new cart, which can be used to place an order.

![The POS app shows a saved cart being restored.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_4.png)

The transaction can now be finished.

![The POS app shows a restored cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_5.png)

#### Creating Quotes

Creating a quote is based on the cart information (for more information on how quotes work, refer to [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.")). When tapping on Create Quote option, the app will prompt with a screen to enter the customer details for the quote.

![The POS app shows the dialog to create a quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_6.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note In case the cart was saved for a particular customer, the quote information will be populated automatically.

Once all the details are entered, tap Create. The app will make a server request to create the quote in the Point of Sale. Once the quote is created, the app will show the quote details and the saved cart will no longer be accessible from the saved carts screen.

![The POS app shows a quote created from a saved cast.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_7.png)

#### Deleting Carts

Delete a cart will delete the cart for the Point of Sale, making it no longer accessible to the user. When selecting the Delete option, a confirmation will be presented. After confirming, the cart will be deleted and will no longer be accessible.

![The POS app shows the dialog to confirm the deletion of a saved cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_8.png)

#### Filtering Carts

The cart listing provides filtering functionality based on different criteria. To filter the carts based on a particular customer, tap By Customer. This option will prompt a screen to enter the customer details for the filtering.

It is recommended to configure a search for one field with little ambiguity to yield the best and broadest results (i.e., last name, phone number, or email). If searching with multiple fields, it could yield a more accurate result however, the limited search could also render no results.

![The POS app shows the search by customer dialog for filtering carts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_9.png)

To filter based on more advanced criteria, tap By Store/Date, the options available are the following:

- Associate Identifier (defaults to current associate)
- Store Identifier (defaults to current store)
- Register ID (based on the selected store)
- Date Range (Today, Yesterday, past 3 days and past 7 days are available)

![The POS app shows the option to search by store and date.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_10.png)

When entering the store ID, the app will attempt to fetch the registers associated with that store. For this functionality to work correctly, tap the Done button on the iPad keyboard, doing so will start the register fetching allowing the field to be populated properly. Once the fetch is completed, you can select a particular register from the store.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Store ID listed in the search results is only available in app build 9.4.1 or above.

![The POS app shows a list of stored carts filtered by store IDs 1 and 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_11.png)

## Known Issues & Restrictions

**Once Payment Process Begins**

The suspend cart functionality is available up until the associate begins the tendering process. Once the payment process has begun you cannot suspend a cart.

**Double Resumes**

Carts that have already been resumed cannot be resumed again. A message will display, "Cart is already Resumed".

**Uniquely Identifiable Items (Serial Numbers or EPC Codes)**

Carts containing items that are uniquely identified either with an EPC code or a serial number cannot be suspended with those items. Because these codes are references to real-world objects, they must be scanned whenever they are added add to the cart. Therefore, it is not practical to save them in a suspended state.

![The POS app shows a cannot suspend cart warning message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_suspend_cart_pos_12.png)

**Phone Number Formatting Guidelines for Saved Cart Searches**

When searching for saved carts by the customer, please enter the phone number without any special characters (i.e., 7814127899). Entering a number with formatting like parentheses or hyphens (e.g., (781) 412-7899) may yield inaccurate results.

**Optimal Performance and Order Size Limitation**

The POS is tested and optimized for 100 lines in a single order (can be >100 items if quantity picker is used). Much larger orders may impact POS performance.

**Billing Address Defaults to Shipping Address When You Resume a Cart**

When you resume a cart that doesn’t have a billing address, the POS automatically uses the shipping address as the billing address.