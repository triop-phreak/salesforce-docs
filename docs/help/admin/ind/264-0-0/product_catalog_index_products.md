---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05c4b34ec895cba964536a6b0dbd47f2325a3a2ad31560cc1e8276751e22c318
title: Manage Your Product Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_index_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a16e3cf0b21b371f0e7c3c43d7c441d3b68a6155d0f381cdf87cf23735aeed
description: To utilize product search and discoverability, you must maintain an accurate index of the product fields and attributes in your product catalog.
products:
  - Revenue Cloud
release: "264"
---
# Manage Your Product Index

To utilize product search and discoverability, you must maintain an accurate index of the product fields and attributes in your product catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128760e60">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128760e60 ">To build and rebuild indexes:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128760e60 ">
            <p>
              <span>Manage Product Index and Search</span>
            </p>
            <p>AND</p>
            <p style="margin-bottom:0;">
              <span>View Product Catalog</span>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Rebuild your index whenever you add, change, or remove items. There are two index rebuild options: Full and Partial.

Use the Full Index Rebuild to rebuild the entire search index, including changes to index settings and structural changes. Use the Partial Index Rebuild to update recent changes to products and assignment categories.

To help you decide when to run a Full or Partial index, refer to the scenarios listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Changes</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Full Index Rebuild</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Partial Index Rebuild</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the <strong class="uicontrol">Manage Fields &amp; Attributes</strong> tab in the search configuration.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the <strong class="uicontrol">Index Settings</strong> tab for localization, such as updating the supported and default languages.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification to the Product Specification Type and the Product Specification Record Type.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification to the Attribute Picklist value when configured with the Attribute Definition.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the Data Translation settings.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Attribute values, such as overriding the picklist values, changing the default values, excluding the picklist values, etc.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the product field values.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the attribute values, such as overriding the picklist values, changing the default values, excluding the picklist values, and etc.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the product category assignments.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Modification of the product data translation values.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Adding the first price book entry for a price book to a product, such as associating the standard price book or another custom price book with the product.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Adding more price book entries to a price book that's already associated with the product.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Updating existing price book entries, including marking them inactive.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Deleting any price book entry.</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Applicable</td><td class="slds-cell-wrap" style="text-align:center;vertical-align:top;">Not Applicable</td></tr></tbody></table>

By default, you can fully index up to 1,000,000 products and you can partially index up to 2,000 products.

When you rebuild the search index, consider these factors.

- If the indexing excludes some products because the individual product size exceeds the limit, contact Salesforce Customer Support.
- You can rebuild the search index up to 60 times per hour. We recommend you to wait at least 5 minutes between full index rebuilds.
- After you initiate a rebuild of an index, we recommend that you wait a few minutes before initiating another rebuild. Rebuilding indexes too quickly results in an error.

To get started with your product index, follow these instructions:

- **[Build the Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&release=264.0.0&type=5)**  
    Rebuild the index every time you add or remove products, change product information, or change search options so that the data accessible to run-time systems is up to date. When the rebuilding is in progress, Product Catalog Management continues to use the existing index. Product Catalog Management uses the updated index only after the index rebuild process is complete.
- **[Rebuild a Product Index Automatically](https://help.salesforce.com/s/articleView?id=ind.product_catalog_rebuild_the_product_index_automatically.htm&release=264.0.0&type=5)**  
    Keep your product index current when catalog changes affect it by turning on automatic rebuilds. The automatic rebuild runs a partial rebuild when product data changes and does a full rebuild when you change search options or when many changes accumulate.
- **[Product Catalog Index Errors and Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_troubleshooting.htm&release=264.0.0&type=5)**  
    Updating the index can, at times, cause errors in products or even index failures. On the Indexes page of the Index and Search Configuration tile, review the different error scenarios and the corresponding actions you can take when updating the index.
- **[Configure Search Index Localization](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_settings.htm&release=264.0.0&type=5)**  
    Localize your search by configuring the index settings. Choose supported languages and set the default language for your search index.