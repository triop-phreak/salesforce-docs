---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f114b5845fb30987d87f3ae3b49189a377782123e3bcc9cec998dbfbbda2d70
title: Create a Bundled Product Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_creation_of_a_bundled_product_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_creation_of_a_bundled_product_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50227ca59374990c33c924fdea785ce7d9e961db391d2c12287876ddd83b460
description: After you create a bundled product (static or configurable), use the Structure tab in the bundled product to add child components such as groups, products, and product classifications.
products:
  - Revenue Cloud
release: "264"
---
# Create a Bundled Product Structure

After you create a bundled product (static or configurable), use the Structure tab in the bundled product to add child components such as groups, products, and product classifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Product Bundle Components

Here's a product bundle structure with home furniture as the example, along with a description of each of the bundle components.

![Groups and product components under a product bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_bundle_components.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146669e74">Bundle Components </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146669e77">Things to note</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Bundle Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e74 ">Product Group (1)</td>

            <td data-label="Things to note" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e77 ">
              <ul>
                <li>A group is mandatory in a configurable product bundle.</li>

                <li>A group is optional in a static product bundle.</li>

                <li>The root product can have multiple root groups or multiple products as its immediate
                  level-one child components. A root group can have either
                  multiple child groups, or multiple products, or a single
                  product classification component as its immediate child
                  component. A child group can contain a single product
                  classification or multiple products.</li>

                <li>A group under a configurable product bundle can contain multiple product components or
                  one product classification component.</li>

                <li>A group under a static product bundle can contain only multiple product components. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e74 ">Product Components (2)</td>

            <td data-label="Things to note" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e77 ">
              <ul>
                <li>You can add a product component under a product or under a product group.</li>

                <li>A static product bundle can only have these child product components:<ul>
                    <li>Static simple product</li>
                    <li>Static bundle product</li>
                  </ul>
                </li>

                <li>A configurable product bundle can have these child product components:<ul>
                    <li>Static simple product</li>
                    <li>Static bundle product</li>
                    <li>Configurable simple product</li>
                    <li>Configurable bundle product</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e74 ">Product Classification Components (3)</td>

            <td data-label="Things to note" class="slds-cell-wrap" style="vertical-align:top;" headers="d146669e77 ">
              <ul>
                <li>You can add product classification components only under product groups. </li>

                <li>You can add only one product classification under a product group.</li>

              </ul>
              <p style="margin-bottom:0;">When you add a product classification component to a group, all products that are based
                on the product classification are automatically added to the
                product bundle at run time. If you have multiple products based
                on a product classification, you don’t need to add each product
                as a product component to a group. Instead, you can add the
                product classification component that automatically adds all the
                products at run time. </p>
            </td>

          </tr>
        </tbody>
      </table>

To create a product bundle structure, follow these instructions:

- **[Add Components to a Static Product Bundle](https://help.salesforce.com/s/articleView?id=ind.product_catalog_add_components_to_a_static_product_bundle.htm&release=264.0.0&type=5)**  
    Static products are non-configurable at run time. That means you can’t add or remove child products, alter product quantities, or configure product attributes at run time. You can add product and product group components to a static product bundle. Product Group components are optional.
- **[Add Components to a Configurable Product Bundle](https://help.salesforce.com/s/articleView?id=ind.product_catalog_add_components_to_a_configurable_product_bundle.htm&release=264.0.0&type=5)**  
    You can add multiple groups, multiple product components, or one product classification component under a product group in configurable bundles.
- **[Product Relationship Management in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_relationships.htm&release=264.0.0&type=5)**  
    Bundle products consist of components such as groups, products, and product classifications. These components are related to each other through product relationships.