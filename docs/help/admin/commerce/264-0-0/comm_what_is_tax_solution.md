---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e28d685c28fd85409c27fc18cc94709996b0ea756cc52f6d18c412d88a8fbd3
title: About the Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_what_is_tax_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_what_is_tax_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aac5478918c79ca4765bd7e7c22fbd6b5832fb0079d1ec891e50ff0807cfdab
description: The manual Salesforce tax solution is a built-in service that calculates taxes for B2B stores that use gross taxation—taxes are included in the product price. The manual Salesforce tax solution supports tax percentage calculations at the country, state, and province level. The manual solution is appropriate if you have a simple gross tax situation. In any case, consult with a tax expert when setting up taxes for your store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# About the Manual Salesforce Tax Solution

The manual Salesforce tax solution is a built-in service that calculates taxes for B2B stores that use gross taxation—taxes are included in the product price. The manual Salesforce tax solution supports tax percentage calculations at the country, state, and province level. The manual solution is appropriate if you have a simple gross tax situation. In any case, consult with a tax expert when setting up taxes for your store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A tax rate specifies the percentage at which a product is taxed and the country, state, and province where that rate applies. A tax treatment maps the tax rate to products. A tax policy collects all the tax treatments for a specific store.

![Block diagram showing how tax entities are related.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/tax_relationship.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note The manual Salesforce Tax solution supports only Gross tax.

For example, you want all adult clothing sold in the United Kingdom (UK) taxed at the full 20% VAT rate. Because children’s clothing is exempt from VAT in the UK, you want to tax children’s clothing at 0%.

1. Assign all adult clothing to the product code Adult-Clothing.
2. Assign all children’s clothing to the product code Child-Clothing.
3. Configure a tax rate with UK, a 20% rate, and a tax code such as VAT.
4. Configure a tax rate with UK, a 0% rate, and a tax code such as No\_Tax.
5. Create a tax treatment that maps the product code Adult-Clothing to the 20% tax rate using the tax code VAT.
6. Create another tax treatment that maps the product code Child-Clothing to the 0% tax rate using the tax code No\_Tax.
7. Assign both tax treatments to the tax policy for the store.

When an adult clothing product is shipped to the UK, the 20% tax rate is applied. When a child clothing product is shipped to the UK, the 0% tax rate is applied.

You can configure a default tax treatment for a store. Use the default tax treatment to simplify the configuration. For example, you want all products in a country to be taxed at the same rate.

1. Assign the same product code to all products, for example, All.
2. Create a tax rate for each country. Assign all tax rates to the same tax code, for example All\_Tax, and whatever rate you want to use for the country.
3. Create a tax treatment that uses the same tax code that all the tax rates are assigned.
4. Assign the tax treatment as the default tax policy for the store.

The default tax treatment is applied to all products, with the tax rate determined by the ship-to-country.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Subscriptions aren't supported in the manual Salesforce tax solution.