---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a67631a3cb3e5f8efc809170aa9989b42ced4fe593c1e443770c706914cb7fa
title: Things to Know About Adding Products to Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_considerations_for_adding_to_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_considerations_for_adding_to_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f22f8bf59261e9a6bd28bc258e87e37b576f37e49d7030388f352e76edc134
description: Review considerations for adding products to opportunities.
products:
  - Sales Cloud
release: "264"
---
# Things to Know About Adding Products to Opportunities

Review considerations for adding products to opportunities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Sorting

- In the opportunity products related list, you can’t sort columns by list price.
- In the Add Products window, you can’t sort by list price after refining your list of products using the search box.

## Opportunity Amount

The opportunity amount is the sum of the products added to the opportunity. You can’t edit the amount without deleting the products from the opportunity.

## Total Price

The total price is the quantity multiplied by the sales price.

## Multiple Currencies

If your Salesforce admin has enabled multiple currencies, the opportunity currency dictates the currency of the associated price book entries. You can’t edit the currency unless you delete the products from the opportunity.

## Product Status

You can add to an opportunity any product with an active price book entry, since product status doesn’t determine a product’s eligibility to be used in a deal. If a product’s status is inactive, but it has an active price book entry, you can still add the inactive product to an opportunity.

#### See Also

- [Add Products to Opportunities](https://help.salesforce.com/s/articleView?id=sales.products_add.htm&release=264.0.0&type=5 "Track what’s selling and in what quantity by adding products to opportunities. Then maintain accurate records by updating the quantities and prices of the products.")