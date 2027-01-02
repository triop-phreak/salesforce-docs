---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c56d6bef20a10a5d6afcc7b95f32ec5327124946f1948c039d0b50b355cee58
title: Tax Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-tax-types.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-tax-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 688e676811a9f956525c6a43d82ad61a64afbb8b9675417a5855500702ae717b
products:
  - Salesforce Order Management
---

# Tax Types

Orders can include two types of taxes: sales tax and value-added tax (VAT).

Sales tax is paid directly on the sale price of goods and services in countries such as the United States. The tax amount is displayed separately from the product prices. This display type is also referred to as “net.”

VAT is an indirect tax on goods and services. The displayed product price includes the tax. If tax fields appear, they usually display “included” instead of the amount. This display type is also referred to as “gross.”

To support both types, Order Management objects include fields for price amounts, tax amounts, combined amounts, and whether an order uses net or gross taxation. You configure page layouts and Salesforce Flow screens to show the appropriate fields for your business needs.

For example, to display net taxation in an order summary page layout, include the `TotalAmount` and `TotalTaxAmount` fields. To display gross taxation, include the `GrandTotalAmount` field. An order summary record always includes all three values, and the `GrandTotalAmount` always equals the sum of the `TotalAmount` and the `TotalTaxAmount`.

Default page layouts display net tax amounts. If your org supports only locales that use sales tax, you can use the default layouts. If your org supports a locale that uses VAT, configure your page layouts to display fields with gross tax amounts.

An org that supports multiple currencies can show net tax amounts for some orders and gross tax amounts for others. In that case, create a user profile for service agents in gross tax locales by cloning the standard user profile. Create page layouts that display gross tax amounts instead of net tax amounts, and assign them to the new profile.

For details about price and tax fields, see the *Object Reference for Salesforce and Lightning Platform*.

For information about how the B2C Commerce integration handles taxes, see the [Salesforce B2C Commerce Storefront Order Data Map](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-b2c-commerce-data-map.md).

**See Also**  


-   [Manage Multiple Currencies Help Topic](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5)
-   [Taxation in Order Management](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-taxation.md)

