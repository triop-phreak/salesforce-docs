---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629ae04ca6bb8609ef04010a8bf8abfd9792982655e061436c6cbbb4cef03ab0
title: Create a Buyer Group or Store Price Book for B2B Commerce Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_assign_pricebooks.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_assign_pricebooks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4e835dd48fa0a056b8c76d7bbde84ef0011f495f64980c1b03711d2175be4d
description: To display prices to your customers, create a buyer group or store price book. You can assign a price book to buyer groups, stores, or both, but you must have at least one. When you assign a price book to a store, any customer who can access the store is eligible for prices within that price book. When you assign a price book to a buyer group, the accounts associated with that buyer group are eligible for prices within that price book.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Buyer Group or Store Price Book for B2B Commerce Stores

To display prices to your customers, create a buyer group or store price book. You can assign a price book to buyer groups, stores, or both, but you must have at least one. When you assign a price book to a store, any customer who can access the store is eligible for prices within that price book. When you assign a price book to a buyer group, the accounts associated with that buyer group are eligible for prices within that price book.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A store price book is useful for a broad range of users because it sets pricing for the entire store. In contrast, a buyer group price book applies to only the buyer group that it’s assigned to. If a buyer user belongs to multiple buyer groups, it’s possible for that user to have multiple price books assigned to them. However, a buyer group must be assigned to the store where the price book appears for the buyers to see pricing in that price book.

For guidance on different ways to set up store or buyer group price books for your B2B store, see [Strategies for Buyer Groups, Entitlements, and Price Books for B2B stores](https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&release=264.0.0&type=5 "Set up buyer groups, entitlements, and price books to customize product visibility and pricing for each buyer in your store. Here are three examples of strategies you can consider for your store.").

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Pricing**.
3. Click **New**.
4. Give your price book a name.
5. Optionally, add a description and set a valid time period.
6. Select **Active**, and then click **Save**.
7. From your new price book, select the **Related** tab.
8. In the Buyer Groups and Stores sections, click **Assign** and select the buyer groups or stores that you want to assign the price book to.
9. Save your changes.

#### See Also

- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")