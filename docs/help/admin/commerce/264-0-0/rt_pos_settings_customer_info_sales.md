---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e3ceb8d94a5081249ed9b0facede4666a45f2751938a6c36ee8f1e52fdd283
title: Capturing Customer Information for Sales in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_customer_info_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f38b6cf38c5faf23c13705d5eda15ed5ef721dd2f4df9dcc43ca3b02d140be0
description: Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale.
products:
  - Commerce
release: "264"
---
# Capturing Customer Information for Sales in Point of Sale

Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale.

For details on capturing customer information for returns, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_require_info_cust_returns.htm&release=264.0.0&type=5 "Collect customer information for all return types in the POS app and increase clienteling opportunities. Store associates can search for existing customer profiles and automatically prefill the return form with the customer’s information. If no profile is found, the store associate can create one for the customer. Additionally, if the original sales order included customer details, those fields also prefill the return form.").

## Prerequisites

- Modern POS App Build: 7.14.5 or greater; 10.2.1 or greater for offline support
- Platform Support: iPad, iPhone
- Offline Support: yes

## Configure Point of Sale CMS for Customer Information Layouts for Sales

Set up Point of Sale CMS to manage customer information layouts and view customer information for sales in the Point of Sale (POS) app.

### Creating Customer Information Layout

Create a layout for capturing customer information in the CMS. For more information, see[layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_intro.htm&release=264.0.0&type=5 "Layouts in Point of Sale offer flexible and modular design options, enabling seamless customization for a variety of user needs. By leveraging Layouts, customers can easily adapt and enhance their digital experiences, ensuring a tailored and efficient solution.").

1. In the CMS, go to **Layouts > Layout Pages > Add Blank Layout**.
2. Add fields for customer information capture. For a list of common fields and their recommended values under **Form Elements**, refer to this [section](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&release=264.0.0&type=5).
3. Add a CTA button with a Button Action of "**Save Customer Info to Cart**" to save the customer information to the cart.
4. (Optional) For any Form Element that you don't want users to edit after it is entered and saved for a transaction, turn on “**Disable Default Value Edits**."
5. (Optional) For fields like lottery code, where the input is typically through an external scanner, turn on '**Allow Barcode Input**.'![The Customer Info section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sales_cust_info.png)

#### Common Customer Information Fields

 
| Customer Information | Form Element - Field |
| --- | --- |
| Salutation | salutation |
| Suffix | suffix |
| First name | firstName |
| Last name | lastName |
| Second name | secondName |
| Customer ID | customerId |
| Alternate customer ID | alternateCustomerId |
| Loyalty ID | loyaltyId |
| Email address | email |
| Phone number (business) | phoneBusiness |
| Phone number (home) | phoneHome |
| Phone number (mobile) | phoneMobile |
| Fax number | fax |
| Tax ID | taxInfo.taxId |
| Address Line 1 | address.addressLine1 |
| Address Line 2 | address.addressLine2 |
| City | address.city |
| State | address.state |
| Postal Code | address.postalCode |
| Country | address.country |

Capturing customer information online can be done through a deep link. For offline capture, both the deep link and clienteling icon can be used.

### Customize Customer Information Layout Mappings

1. In CMS, go to **Store Management > Store Settings > Clienteling**.
2. Edit **Customer Information Capture Configuration (customerInfoConfig)**.
3. Select a layout for the **Transaction Type of Sale**. This store setting functions similarly to the app configuration setting "Customer Info Layout (CustomerInfoLayoutID)." From app builds 10.3.1 onwards, **use the Customer Information Capture Configuration (customerInfoConfig)** instead.
4. Optionally, turn on **Allow Customer Info Modification** to permit editing of customer information after an order is placed.![The Customer Information Layout Mappings Configuration section of Point of Sale CMS with the No Receipt Return setting turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cust_info_sales_nrr.png)

### Configuring Layout Accessibility

Capturing customer information online can be done through a deep link. For offline capture, both the deep link and clienteling icon can be used.

#### Configure Deep Link

1. Edit a layout or hamburger menu.
2. Using the deep link picker, go to **Layout > Get Customer Info Layout**.
3. Select a layout.![The Select a Deep Link section of Point of Sale CMS, where you go to Get Customer Info Layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_setting_cust_sales_deep_link.png)

#### Configure Clienteling Icon

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Turn off **Disable Clienteling Search in Checkout (HideClienteling)** to show the clienteling icon.

1. In CMS, go to **Apps**.
2. Edit ‌app configuration.
3. Turn on **Show Clienteling Icon (ClientelingVisibility)**.

### Configuring Receipts

Customer information can be printed on both print and email receipts.

#### Configure Print Receipts

1. In CMS, go to **Apps**.
2. Edit ‌app configuration.
3. Go to **Modules > POS**.
4. Edit **Receipt Configuration**.
5. Configure print tags for printing customer information by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5 "Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.").

#### Configure Email Receipts

1. In CMS, go to **Store Management > Email & Print Templates**.
2. Select **Transaction Print Receipt**.
3. Configure email tags for printing customer information by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&release=264.0.0&type=5 "Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.").

## View Customer Information Layouts and Reports for Sales in the POS app

Access and configure customer information layouts for sales in the Point of Sale (POS) app.

### Capture Customer Information Online

Add products to the cart and tap the **Get Customer Info Layout** deep link. Add the customer's information and save it. If **"Disable Clienteling Search in Checkout" (HideClienteling)** is turned off, the Clienteling icon updates to show the customer's first name and indicate that this is a guest order.

![The Customer Info window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cust_info_sales_pos_app.png)

### Capture Customer Information Offline

Add products to the cart and tap either the Clienteling icon or the **Get Customer Info Layout** deep link. Add the customer's information and save it. If "**Disable Clienteling Search in Checkout (HideClienteling)**" is turned off, the Clienteling icon updates to show the customer's first name and indicate that this is a guest order.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important In addition to disabling the "**Disable Clienteling Search in Checkout" (HideClienteling)** setting, make sure that a layout is configured and linked under "**Customer Info Layout" (CustomerInfoLayoutID)** in your app configs for the clienteling icon to be visible.

![The POS app offline and in Guest Mode, with an item in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cust_laoyout_id_pos.png)

### Edit Customer Information

If **Allow Customer Info Modification** is turned on, the customer's information can be edited in the cart and on the order details screen. To do this, tap the **Order History**deep link and search for an order. Then, tap the customer's name to show the **Customer Information** window, allowing you to edit the customer's information.

![The Customer Info window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cust_info_sales_pos_app.png)

### Reporting

Customer information is logged in the TLogs at the transaction level. Note that the format differs between XML and JSON.

In XML, the first and last names are merged into a single field, "`OfficialName`".

```
<person>
     <OfficialName>John Doe</OfficialName>
     </person>
```

In JSON, they are stored as separate fields: "`firstName`" and "`lastName`".

```
{
     "person": {
     "firstName": "John",
     "lastName": "Doe" }
     }
```

### Known Issues and Restrictions

- Without a cart created, the POS app won't permit you to enter customer information using this feature.
- If customer information is added to a cart as a guest and then an existing or new customer is chosen to link to the cart, the previously captured information is erased.
- If customer information is added to a cart as a guest and then a suspended cart with another customer is linked, the previously captured information is erased and replaced by the customer from the suspended cart.
- If customer information is captured in online mode and the same cart is used in offline mode, the app won't port the customer information as customer login is not supported in offline mode. The user has to add the information again before submitting the order.
- If customer information is captured in offline mode and the same cart is used in online mode, the app ports the customer information as customer login is supported in online mode.
- Federal ID collection as part of checkout is still not part of customer properties and can't be moved to the customer info layout.
- If Save Address to User's Profile (**App > Modules > Cart**) is set to "**Always Save Address**," then the customer's profile address is linked to the shipping address in the cart. Every time a shipping address is added to the cart, it also updates the customer's profile address.