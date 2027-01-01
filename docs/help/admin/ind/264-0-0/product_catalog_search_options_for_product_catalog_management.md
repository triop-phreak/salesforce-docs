---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12af180abcec14de05580a9cf2519021afd1e3d32e2871fa3e2a915e35a112d
title: Search Options in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_search_options_for_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_search_options_for_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94e121b6ef0508dff44e163cc4cbee788519f1d47983fc0a62b3a108ae1111b0
description: Product Catalog Management gives your sales reps three search options to quickly find the products in a catalog. They can choose the search option based on its search capabilities and the size of the product catalog.
products:
  - Revenue Cloud
release: "264"
---
# Search Options in Product Catalog Management

Product Catalog Management gives your sales reps three search options to quickly find the products in a catalog. They can choose the search option based on its search capabilities and the size of the product catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

The search options are Salesforce Object Query Language (SOQL) search, Indexed search, and Product field search (SOSL based).

SOQL based search: This option is suitable for simple product searches. It can search for products by term, and it has a quick find feature within the transaction line table (such as a specific UI element). The search API supports filtering by ‌standard and custom Product2 fields.

Indexed search: This option provides comprehensive search capabilities, including configurable term-based search across various product fields, product attributes, faceted search, guided product selection (question-based), and quick find.

Product field search (SOSL): This option is suitable for large product catalogs (over 4 million products),This option searches across text-indexed fields of the product object, including key fields such as product name, description, product code, and SKU

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237024e77">Capability</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237024e80">SOQL Based Search</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237024e83">Indexed Search</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237024e86">Product Field Search</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e77 ">Catalog size</td>

          <td data-label="SOQL Based Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e80 ">Less than or equal to 250,000 products.</td>

          <td data-label="Indexed Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e83 ">Less than or equal to 4 million products.</td>

          <td data-label="Product Field Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e86 ">More than 4 million products and up to 20 million products.&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e77 ">Setup</td>

          <td data-label="SOQL Based Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e80 ">Not Required</td>

          <td data-label="Indexed Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e83 ">Required</td>

          <td data-label="Product Field Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e86 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e77 ">Supported capabilities</td>

          <td data-label="SOQL Based Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e80 ">Term-based search by product name</td>

          <td data-label="Indexed Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e83 ">
            <ul>
              <li>Faceted search</li>

              <li>Full and partial indexing</li>

              <li>Search index configuration</li>

              <li>Term-based search for product fields or attributes</li>

              <li>Guided product selection</li>

            </ul>
          </td>

          <td data-label="Product Field Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e86 ">Term-based search by product fields such as name, description, product code, and
            SKU.</td>

        </tr>
        <tr class="">
          <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e77 ">Unsupported Capabilities</td>

          <td data-label="SOQL Based Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e80 ">
            <ul>
              <li>Faceted search</li>

              <li>Attribute- based search</li>

              <li>Guided product selection</li>

              <li>Search by translated product name</li>

            </ul>
          </td>

          <td data-label="Indexed Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e83 ">Search by translated, searchable, and filterable field or attribute values. </td>

          <td data-label="Product Field Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d237024e86 ">
            <ul>
              <li>Faceted search</li>

              <li>Attribute -based search</li>

              <li>Guided product selection</li>

              <li>Search by translated product name and description</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Product Field Search in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_field_search_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Sales reps can use the Product field search option to quickly locate specific products within large catalogs (millions of products) by searching text-indexed fields such as Product Name, Description, Product Code, and SKU.
- **[Product Index and Search in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_and_search_of_product_catalog.htm&release=264.0.0&type=5)**  
    Enable sales reps to find products quickly and easily with an index of all the products available across catalogs. Specify searchable fields and attributes that users can use to search the index for products.
- **[Semantic Search](https://help.salesforce.com/s/articleView?id=ind.product_catalog_semantic_search.htm&release=264.0.0&type=5)**  
    Semantic search reduces “no results found” pages, lowers bounce rates, and improves conversions by interpreting search intent. It matches product names, descriptions, categories, and dynamic attributes based on the words that buyers enter in the search bar.