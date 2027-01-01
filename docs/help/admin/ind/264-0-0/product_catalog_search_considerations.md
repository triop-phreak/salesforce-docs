---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd8f4b4a3e60263237a924b039d89fc55e26dedf97c883bbb6946537b0196c92
title: Search Considerations When Using Indexed Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_search_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_search_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25cc894ff9023219a6fa87f2f752a1101ccaeac2aa23b3992af35122ca06035f
description: When users search for a product by using a search term, Product Catalog Management checks for an exact match to the search term. If it can't find an exact match, PCM uses typo correction to help users find the product they're looking for.
products:
  - Revenue Cloud
release: "264"
---
# Search Considerations When Using Indexed Data

When users search for a product by using a search term, Product Catalog Management checks for an exact match to the search term. If it can't find an exact match, PCM uses typo correction to help users find the product they're looking for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Here are some search considerations to keep in mind.

- Search terms support prefix matching, which is enabled by default and works alongside partial search. It helps locate products when your search term matches the beginning of a product name, product code, or product SKU. For example, typing “Think” finds “ThinkPro X1 Carbon” and typing “LP-X1” finds SKU “LP-X1C-2025”.
- Prefix matching applies to search terms with at least 3 characters. It works on the Product Name, Product SKU, and Product Code fields, if they're marked as searchable. To make the fields searchable, see [Configure Searchable Fields & Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&release=264.0.0&type=5 "Specify the indexed fields and attributes you want to be searchable by sales reps and customers to find relevant products.").
- Typo tolerance in search terms is supported, provided the search terms have three or more characters. Typo tolerance handles user input errors, such as misspellings and typographical errors, and it provides relevant search results. Typo tolerance can autocorrect a search term when the closest match is within 2 character corrections. For example, the search term “Coff” is autocorrected to “Coffee”. However, the search term “Cof” can't be autocorrected to Coffee because it takes more than 2 character corrections to reach Coffee.
- You can enter a maximum of 1024 characters or 32 words in the search field as a search term per search.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Acme sells a wide range of computers. Here are the different products they offer and their attributes. Only some of its fields and attributes are marked as searchable and indexed.

     
| Product Name (Indexed Field) | Storage | RAM (Indexed Attribute) | Display Size (Indexed Attribute) | Color (Indexed Attribute) | Graphics Card |
| --- | --- | --- | --- | --- | --- |
| Laptop 1 | 256GB | 16GB | 15Inch | Red | 16GB |
| Laptop 2 | 256GB | 32GB | 21Inch | Blue | 16GB |
| Laptop 3 | 512GB | 64GB | 15Inch | Black | 32GB |
| Laptop 4 | 512GB | 64GB | 21Inch | Silver | 32GB |
| Desktop 1 | 256GB | 16GB | 15Inch | Red | 16GB |
| Desktop 2 | 256GB | 32GB | 21Inch | Blue | 16GB |
| Desktop 3 | 512GB | 64GB | 15Inch | Black | 32GB |
| Desktop 4 | 512GB | 64GB | 21Inch | Silver | 32GB |
| Supercomputer | 1TB | 256GB | 24Inch | Gray | 128GB |

Here are some sample search terms and responses based on the indexed data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144515e339">Search Terms</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144515e342">Responses</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144515e345">Reason</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">15Inch Laptop</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">
                  <ul>
                    <li>Laptop 1</li>

                    <li> Laptop 3</li>

                    <li>Desktop 1</li>

                    <li>Desktop 3</li>

                  </ul>
                </td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">The size field is indexed and all these products have at least 1 matching term
                  (15Inch).</td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">Desktop</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">
                  <ul>
                    <li>Desktop 1</li>

                    <li>Desktop 2</li>

                    <li>Desktop 3</li>

                    <li>Desktop 4</li>

                  </ul>
                </td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">The product name is indexed.</td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">Gray Supercomputer</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">Supercomputer</td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">Only one product matches the search terms.</td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">Supercomptute</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">Supercomputer</td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">The search term has more than 3 characters and there's a typo with less than 2
                  incorrect characters.</td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">16GB</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">
                  <ul>
                    <li>Laptop 1</li>

                    <li>Desktop 1</li>

                  </ul>
                </td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">
                  <p>The RAM attribute is indexed and these two products have a matching value.</p>
                  <p style="margin-bottom:0;">Although 16GB also matches the graphics card for Laptop 2 and Desktop 2, they're
                    not returned in the search because the Graphics Card attribute isn't indexed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">Lap</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">
                  <ul>
                    <li>Laptop 1</li>

                    <li>Laptop 2</li>

                    <li>Laptop 3</li>

                    <li>Laptop 4</li>

                  </ul>
                </td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">Prefix matching is enabled by default and matches the beginning of the product
                  name, so this three-character term returns all products whose name starts with
                  "Lap".</td>

              </tr>
              <tr class="">
                <td data-label="Search Terms" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e339 ">512GB</td>

                <td data-label="Responses" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e342 ">No results</td>

                <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d144515e345 ">The storage field isn't marked as searchable and isn't indexed.</td>

              </tr>
            </tbody>
          </table>