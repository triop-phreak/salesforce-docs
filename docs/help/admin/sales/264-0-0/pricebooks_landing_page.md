---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28adbb967b2051e15f00a70a8fcae0ad59e02c7e3dd70604d9d9c763a9558101
title: Manage Price Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pricebooks_landing_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pricebooks_landing_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911ca78a7e9aae686aaf7ecbd396d27eb68a2a1f3c1565191ccc929e449d2c7e
description: Price books track the prices of products and services that your company offers to customers.
products:
  - Sales Cloud
release: "264"
---
# Manage Price Books

Price books track the prices of products and services that your company offers to customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A price book is a list of products and their prices.

- The standard price book is the master list of all your products and their default standard prices. Salesforce creates the standard price book when you start creating product records. It includes all your products and their standard prices regardless of any custom price books that include those products.
- A custom price book is a separate list of products with custom prices, called list prices. Custom price books are ideal for offering products at different prices to different market segments, regions, or other subsets of your customers. Create a separate price book for each set of customers that you want to address. For example, if you have one set of prices for domestic customers and another for international customers, create a domestic price book and an international one.

A price book entry is a product with its price as listed in a price book. Each price book entry specifies a currency for the price.

- Standard price book entries are the default (standard) prices for the products and services in the standard price book. When you create a product record, Salesforce creates a standard price book entry. You can mark the standard price book entry as active or inactive, depending, for example, on whether you intend to start selling the product right away.
- Custom price book entries are the custom (list) prices for the products and services in your custom price books. Custom price book entries can be created only for products with active standard price book entries.
- In Lightning Experience, Product detail pages display the Standard Price related list and the Price Books related list as a single Price Books related list.
- If you customize the Price Book Entry detail page layout, no field dependencies exist for price book entry fields in the user interface. If the Use Standard Price checkbox is removed from the page layout, and this checkbox is selected for a price book entry, you can’t edit the list price. The List Price field is disabled and can’t be enabled on this page.

- **[Create Custom Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_create.htm&release=264.0.0&type=5)**  
    Create custom price books for each market segment that your sales reps sell to. Then add products to each price book with the prices that you offer each market segment. For example, if you sell to domestic and international customers at different prices, you can create two custom price books: a domestic one and an international one.
- **[Considerations for Creating and Maintaining Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_considerations_for_creating.htm&release=264.0.0&type=5)**  
    Before you create a price book, consider a few key points.
- **[Guidelines for Sharing Price Books](https://help.salesforce.com/s/articleView?id=sales.products_sharing.htm&release=264.0.0&type=5)**  
    Extend access to price books to more of your sales team members through sharing in Salesforce Classic.
- **[Considerations for Removing Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_delguide.htm&release=264.0.0&type=5)**  
    To remove price books from related lists, you can archive, deactivate, or delete the price books. Each removal option has a different result. Before you remove a price book from your related lists, determine which option best fits your business needs.
- **[Considerations for Removing a Product from a Price Book](https://help.salesforce.com/s/articleView?id=sales.deleting_products.htm&release=264.0.0&type=5)**  
    Before you remove a product from a price book, consider a few key points.