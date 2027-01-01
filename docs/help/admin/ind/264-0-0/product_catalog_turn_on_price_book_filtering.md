---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5ef6541c642cf1d7441da8d2d00a348b2c2f020876474762d42353f814311c8
title: Turn On Price Book Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_turn_on_price_book_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_price_book_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 825476c771799939afcc6a01d148667b59bed651fb7dd51d2a3c6f2bd437b73f
description: Price book filtering addresses incomplete product results in large catalogs when the price book and catalog overlap are minimal. Price book filtering retrieves only the products that are associated with the selected price book, so you see relevant results without going through the entire catalog.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Price Book Filtering

Price book filtering addresses incomplete product results in large catalogs when the price book and catalog overlap are minimal. Price book filtering retrieves only the products that are associated with the selected price book, so you see relevant results without going through the entire catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121138e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121138e59 ">To turn on price book filtering:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121138e59 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

This issue occurs in these two scenarios when you:

- Browse catalogs with a quote that has a selected price book.
- Configure bundles by using product classifications.

When browsing catalogs, you can encounter situations where no products or only a few products appear, even though products with matching price book entries exist in your catalog. A similar issue occurs during bundle configuration when valid products are available for a product classification.

Price book filtering uses your transaction's price book earlier in the process during product listing, search, and guided selection.

If you use the index and search capability, rebuild the search index when you associate price books with products or remove price books from products. To learn when to run a full or partial index rebuild, see [Manage Your Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_products.htm&release=264.0.0&type=5 "To utilize product search and discoverability, you must maintain an accurate index of the product fields and attributes in your product catalog.").

Before you begin:

If you're using indexed data, rebuild the index before turning on Price Book Filtering. See [Build the Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&release=264.0.0&type=5 "Rebuild the index every time you add or remove products, change product information, or change search options so that the data accessible to run-time systems is up to date. When the rebuilding is in progress, Product Catalog Management continues to use the existing index. Product Catalog Management uses the updated index only after the index rebuild process is complete.").

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. Turn on **Price Book Filtering**.

#### See Also

- [Manage Your Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_products.htm&release=264.0.0&type=5 "To utilize product search and discoverability, you must maintain an accurate index of the product fields and attributes in your product catalog.")