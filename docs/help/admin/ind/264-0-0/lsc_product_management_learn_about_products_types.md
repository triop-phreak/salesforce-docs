---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b932c60b5f84662997d288279123d039b1592ef9ba8015f639dc993cae2210f
title: Products and Product Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_learn_about_products_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_learn_about_products_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9749133112f4eab6c404f51a734d95e79f0a43dfc2ccf0d8101c247e8659017c
description: Before you set up products in your org, learn about the different types of products, their hierarchy and groupings, and how they all fit together.
products:
  - Life Sciences
release: "264"
---
# Products and Product Types

Before you set up products in your org, learn about the different types of products, their hierarchy and groupings, and how they all fit together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

In Life Sciences Cloud, use the Life Science Marketable Product object to create all product types. Physical and sellable products are created by using the Product2 object and associated with the Life Science Marketable Product record of type Product.

Product Types are groupings that help organize the products that a company sells, markets, and distributes as samples. Life Sciences Cloud gives you the flexibility to create hierarchies among the product types by using the Parent Product field in the Life Science Marketable Product object. However, there are certain limitations around implementing child product types for each parent type.

Here are the various groupings of products in Life Sciences Cloud and the parent-child hierarchies that you can set up for each product type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.265624999999996%">
        <col style="width:31.25%">
        <col style="width:19.53125%">
        <col style="width:26.953125%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d145344e77">Product Type</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d145344e80">What it Means</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d145344e83">Example</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d145344e86">Child Product Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Market</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents a grouping of medical areas.</td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Diabetes</td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Brand</li>

              <li>Product</li>

              <li>Indication</li>

              <li>Therapeutic Area</li>

              <li>Brand Indication</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Therapeutic Area</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents a category of medical conditions that share pathophysiological
            features. </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Endocrinology</td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Product</li>

              <li>Indication</li>

              <li>Therapeutic Area</li>

              <li>Brand Indication</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Brand</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents the brand name of the medicine, device, or therapy prescribed for
            treating a medical condition. </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Glipizide</td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Brand</li>

              <li>Product</li>

              <li>Indication</li>

              <li>Therapeutic Area</li>

              <li>Brand Indication</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Product</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents tangible, physical, sellable products. Each individual product,
            defined using a Product2 record, can be further categorized as an order item, a
            promotional item, or a sample. </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Glipizide 1mg</td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Product</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Indication</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents an individual medical condition that requires an intervention. </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Polyurea</td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Product</li>

              <li>Indication</li>

              <li>Therapeutic Area</li>

              <li>Brand Indication</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e77 ">Brand Indication</td>

          <td data-label="What it Means" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e80 ">Represents an instance of the brand discussed in the context of a specific
            indication. </td>

          <td data-label="Example" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e83 ">Glipizide for Polyurea </td>

          <td data-label="Child Product Types" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d145344e86 ">
            <ul>
              <li>Product</li>

              <li>Indication</li>

              <li>Therapeutic Area</li>

              <li>Brand Indication</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Therapeutic areas and indications are not sellable but they maintain the hierarchical structure for delivering product guidance during a visit.

#### See Also

- [Create Products from the Product Hierarchy View](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_search_create_edit_product_hierarchy_view.htm&release=264.0.0&type=5 "The Product Hierarchy view emulates the market, therapeutic area, or SKU structure of Life Sciences organizations, providing complete visibility into an organization's entire range of products. This overview is useful for all the business functions that use products in various capacities, such as Visits and Sample Management. Search for products, create products, and edit or delete products directly from the Product Hierarchy view.")