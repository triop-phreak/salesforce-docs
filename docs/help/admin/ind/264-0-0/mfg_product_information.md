---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f529966abd4064247d4263a1fc1918d786021e0c32696f5b8266b7496207a929
title: Products in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_product_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_product_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05e96cee0b9e15444a316278095174bccf820248a1f75a08b09452c3bcc65682
description: A product is a stock-keeping unit that has a commercial value and can be sold to a customer. Product records represent items and services that can be sold to customers. Well-defined products are critical in the processes of different teams and functions at manufacturers.
products:
  - Manufacturing
release: "264"
---
# Products in Manufacturing Cloud

A product is a stock-keeping unit that has a commercial value and can be sold to a customer. Product records represent items and services that can be sold to customers. Well-defined products are critical in the processes of different teams and functions at manufacturers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## How Manufacturers Use Product Records

Review how various teams at manufacturers use product records.

 
| Team | Usage |
| --- | --- |
| Product Design | Product design teams define the key specifications of products and configure their attributes. They define the hierarchy of products and design simple and bundled products. They also curate rules on product availability and qualification |
| Catalog Management | Product catalog management can organize products using catalogs and categories. They maintain product taxonomies to easily create and configure products. |
| Sales | Sales teams can add the most suitable products for their customers from price books or catalogs to quotes, opportunities, orders, or sales agreements. They can configure products’ attributes and hierarchies during sales negotiations. They can also allocate sales targets based on the sale of products and forecast the sale of different products. |
| Customer Service | Customer service teams use product information to provide meaningful, proactive interactions to customers. They primarily use information about specific product units that are manufactured, sold, or delivered to customers, which are called assets. An asset record represents an instance of a product record. Service teams can track the activities of assets owned by partners and customers, and manage asset fleets. |
| Inventory Management | Inventory management teams plan inventory stock and movement by using product information as the foundation for inventory-specific information. They capture inventory-specific information, such as products at specific inventory locations, products transferred to different locations, serialized products, and products required to complete work orders. |
| Warranty Administration | Warranty teams define warranty terms for products and product families. They can also define the typical faults in products and standardize the type of labor services to remedy the faults. |

## Product Record Fields

Teams at manufactures use the fields on Product for different purposes. To determine the level of access of each persona to different fields, customize the Product record page layout and field-level security settings.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important To use some Product fields mentioned in this topic, you must use Product Catalog Management in Manufacturing Cloud. See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88631e173">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88631e176">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88631e179">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Name of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can describe the name of the standalone product or the
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Type of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Select None if it’s a simple, standalone product that doesn’t have any
              components or an associated product hierarchy. Select Bundle if your product has
              components that are sold together as one unit.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product Family</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Product family of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">A product family represents a collection of related products. To create product
              families, create picklist values for the Product Family field on the Product
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Product code for this record.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product design teams can use this field to capture a unique identifier for each
              product or part that they manufacture or sell.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product SKU</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">SKU for the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Manufacturers can use this field with or instead of the Product Code
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Universal Product Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The code available as part of retail product packaging. It consists of twelve
              numeric characters that uniquely identify a company’s individual product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Inventory managers can use the universal product code to track product
              inventory.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Manufacturer Part Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The unique number assigned by the manufacturer to identify the part.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to specify the company-specific identifier
              of a product part.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Product Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">A text description of the product record.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to describe the product. They can also use
              this field to describe the components of a bundled product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Indicates whether this record is active (true) or not (false).</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">This field indicates if the product record can be used in different processes,
              such as sales negotiations. For example, only active products can be added to
              orders, quotes, or sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Based On</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The product classification that the product is based on.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">A product classification is a template that holds a collection of attributes
              for similar products. A product that’s based on product classification inherits all
              the attributes associated with the product classification. Product designers create
              products using product classifications to quickly assign attributes to
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Is Assetizable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Indicates if the product becomes an asset after it’s sold or delivered to a
              customer.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Manufacturers create asset records to model physical items of commercial value
              that are manufactured, delivered, sold to a customer, or installed as a part of
              another asset. An asset is an instance of a product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Business Brand</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The business brand that the product is sold under.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">
              <p>If a manufacturer sells products under different customer-facing business brands,
                they can specify the details of the brand in a Business Brand record. They can
                also create a parent brand and associate multiple brands with it.</p>
              <p style="margin-bottom:0;">Admins can create sharing rules that provide brand-specific information with
                various users and stakeholders.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Make Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The make name of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Manufactures use make names as specific designations to describe a line of
              product offerings, the manufacturer of the product, or the brand that the product is
              sold under.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Model Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The model name of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Model names give information about the configuration or version of the
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Model Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The year that the product model was made for.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">A model year helps manufactures specify the year a product was released for
              sale. It helps them differentiate between different iterations of a product over
              time.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Serialized</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Indicates if a product is a serialized product (true) or not (false).</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">
              <p>A serialized product is a product unit with a unique serial number. A serialized
                product record represents a product that’s at a specific inventory location. For a
                serialized product record, if the associated Product record was marked as
                Serialized, you can associate the serial numbers with the Product Item to identify
                how many units of each serialized product are available at a specific location. </p>
              <p style="margin-bottom:0;">Manufacturers create serialized products to track their inventory better and get
                more visibility into the products across their supply chains.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Quantity Unit of Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Unit of the quantity of the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">The Quantity Unit Of Measure field on Product Item inherits this field’s
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Specification Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The specification type of the product. </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">
              <p>Product designers can define specification types of products based on the
                industry that the product is sold to or the usage of the product.</p>
              <p style="margin-bottom:0;">The specification type of a product can determine the record type and the page
                layout that users use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">External ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The unique identifier of the product in an external data source.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to integrate product information with
              external systems.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">External Data Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The external data source that stores information about the product.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to integrate product information with
              external systems.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Availability Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The date from when the product is available to be sold or used.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to define the selling period of a
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Discontinued Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The date from when the product can’t be sold or used.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to define the selling period of a
              product.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">End Of Life Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">The date after which the product isn’t supported, ordered, or
              maintained.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can use this field to retire commercial products when the
              business decides to discontinue selling or supporting permanently.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Display URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">A URL of the product image on an external data source.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">The product image is shown on the product list and product details
              page.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e173 ">Configure During Sale</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e176 ">Indicates if a user can configure a product or a product bundle during a sale
              (Allowed), or not (Not Allowed).</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d88631e179 ">Product designers can specify if a product is static or configurable when
              they’re designing their product catalog.</td>

          </tr>
        </tbody>
      </table>