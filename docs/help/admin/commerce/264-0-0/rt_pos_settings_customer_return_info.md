---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff891bf60c75e0fd31934127220a03b983a1638bce93eae0f49e234a0daf15d2
title: Capturing Customer Information for Returns with Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_customer_return_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_return_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88eb2816e715ee1ce586c324dc1a7b94c9f185fe1ddd27a5915e8d77e756d546
description: View and manage customer information for returns, both online and offline. Customize a layout so that Point of Sale (POS) app users can see the information during the return process, including customer name and email address.
products:
  - Commerce
release: "264"
---
# Capturing Customer Information for Returns with Point of Sale

View and manage customer information for returns, both online and offline. Customize a layout so that Point of Sale (POS) app users can see the information during the return process, including customer name and email address.

Merchants can select whether capturing customer information is mandatory for receipted, and nonreceipted returns.

This feature is solely for capturing customer information on returns, not related to Clienteling SPI or SFOMS. For details on capturing customer information, see [sales](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&release=264.0.0&type=5 "Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale.").

## Prerequisites

- Modern POS App Build: 10.3.1 and later
- Platform Support: iPad & iPhone
- Offline Support: yes

## Configure Point of Sale CMS for Customer Information Layouts

Set up Point of Sale CMS to manage customer information layouts and view customer information for returns in the Point of Sale (POS) app.

### Create Customer Information Layout

Create a layout for capturing customer information in the CMS. For more information, see [layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_intro.htm&release=264.0.0&type=5 "Layouts in Point of Sale offer flexible and modular design options, enabling seamless customization for a variety of user needs. By leveraging Layouts, customers can easily adapt and enhance their digital experiences, ensuring a tailored and efficient solution.").

1. Go to **Layouts > Layout Pages > Add Blank Layout**.
2. Add fields for customer information capture. For a list of common fields and their recommended values under Form Elements, refer to this [section](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_return_info.htm&release=264.0.0&type=5).
3. Add a CTA button with an action of "**Save Customer Info on Return**" to save the customer information to the cart.
4. (Optional) For any Form Element that you don't want users to edit after it is entered and saved for a transaction, turn on “**Disable Default Value Edits**."
5. (Optional) For fields like lottery code, where the input is typically through an external scanner, turn on '**Allow Barcode Input**.'![Return Customer Info in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_return_customer_info.png)

#### Common Customer Information Fields

 
| Customer Information | Form Element - Field |
| --- | --- |
| First Name | firstName |
| Last Name | lastName |
| Phone Number | phone |
| Email Address | email |
| Personal ID | personalId.value |
| Personal ID expiration | personalId.expiry |
| Personal ID Issued State | personalId.issuedBy |
| Personal ID Issued Type | personalId.type |
| Tax ID | taxInfo.taxId |
| Address Line 1 | address.addressLine1 |
| Address Line 2 | address.addressLine2 |
| City | address.city |
| State | address.state |
| Postal Code | address.postalCode |
| Country | address.country |

### Customize Customer Information Layout Mappings

1. Go to **Store Management > Store Settings > Clienteling**.
2. Edit **Customer Information Capture Configuration (customerInfoConfig)**.
3. Select a layout for the **Transaction Type of Return**. This store setting functions similarly to the app configuration setting "**Customer Info Layout (CustomerInfoLayoutID).**" From app builds 10.3.1 and later, use **Customer Information Capture Configuration (customerInfoConfig)** instead.
4. Optionally, turn on **Customer Info Required for Receipt Return** to mandate customer information for receipted returns. Select a return layout to turn on this setting.
5. Optionally, turn on **Customer Info Required for No-Receipt Return (NRR)** to mandate customer information for nonreceipted returns. Select a return layout to turn on this setting.![The Customer Information Layout Mappings Configuration in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_customer_info_layout.png)

## View Customer Information Layouts and Reports in the POS app

Access and configure customer information layouts in the Point of Sale (POS) app.

For returns with a receipt, the Customer Information layout only shows if a layout is chosen in the layout mappings and "**Customer Info Required for Receipted Returns**" is turned on. The layout appears as soon as the user selects **Return** in the shopping cart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If editing an order, even if an item is canceled (deleted) and the order is completed, the Customer Information layout still appears if "**Customer Info Required for Receipted Returns**" is turned on. This is because such cases are still considered returns, requiring customer information.

![The Return Customer Info window in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_return_customer_info_layout.png)

Similarly, nonreceipted returns show the layout if a layout is chosen in the layout mappings and "**Customer Info Required for No Receipt Returns**" is turned on.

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

### Known Issues & Restrictions

- We don't support integration with Fraud Check Processors (for example, Kount).
- It isn't possible to configure the policy based on the tender type returned.
- Returnee details aren't displayed in the Order History or kept outside of the export.
- Filling out the return customer info doesn't update the customer's profile on the app.