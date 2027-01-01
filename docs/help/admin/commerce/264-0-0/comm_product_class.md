---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a04b14635b74c7c9913c5784fa958d6cd470dfd796ee28fc4d2085b0d8bc5bfa
title: Product Classes, Variations, and Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc3f4fc58b8568654698d9c185a531d6b33e3b7d09658e96b750be23862a0fd
description: A product class determines whether a product is sold individually or has variations. You can assign a product variation up to five attributes. Each variation has its own SKU so that you can track it.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Classes, Variations, and Attributes

A product class determines whether a product is sold individually or has variations. You can assign a product variation up to five attributes. Each variation has its own SKU so that you can track it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For example, you could define an attribute set called Apparel that includes five attributes: size, color, fit, fabric, and pattern. You can then use the Apparel attribute set to define variations for all products that are clothing.

To track product class values from the Product Workspace, add the Product Class and Product SKU fields to the Product page layout.

![Product Classes, Attributes, and Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_productclass_var_attr.png)

You can use these product classes.

- Simple—A product that is purchased individually and isn’t associated with variations. For example, a black backpack in a single size doesn’t have any variations. A simple product has one SKU that customers use to purchase the product.
- Variation Parent—A product that is a parent of variation products. A customer can’t purchase a variation parent. Only variations of a parent can be purchased.
- Variation Product—A product that is a child record of a variation parent. Each variation product represents a unique set of attribute values and has its own SKU. For example, consider a variation product that is a child of a Pants variation parent. The variation product uses an Apparel attribute set, which includes these attributes: size (S, M, L), color (Yellow, Green, Red), and fit (slim, casual, regular). So, an example of a variation product can be pants that are assigned the values S, Y, and slim.
    
    You can create variations only from a product with the Variation Parent product class. Cloning a variation product creates a simple product rather than another variation product.
- Product Set—A collection of related products that can be priced and purchased separately. For example, you can create a collection of floral dresses in a Spring Dresses product set and price each product separately.

This table shows the product elements that each class supports.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75194e105">Product Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75194e108">Simple Product Class</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75194e111">Variation Parent Class</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75194e114">Variation Product Class</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75194e117">Product Set Class</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">SKU</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Standard &amp; Custom Fields</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">Cloned from parent variation product</p>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Attribute Set</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">&nbsp;</td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">&nbsp;</td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Variation Attribute</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">&nbsp;</td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">Unique by SKU</p>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Images</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Attachments</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">&nbsp;</td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Category</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">Automatically assigned the same category as the variation parent product</td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Entitlement</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">Assign the parent variation product to the entitlement first</p>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Price</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Orders</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Localization</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">&nbsp;</td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Tiered Pricing</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">No</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">Only for the child products</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Searchable in Store</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">But the parent variation product doesn’t appear in stores</p>
          </td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Search Index</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Add to Cart</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Add to Wishlist</td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">View in Order Summary </td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Product Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e105 ">Inventory </td>

          <td data-label="Simple Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e108 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Variation Parent Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e111 ">&nbsp;</td>

          <td data-label="Variation Product Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e114 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Product Set Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d75194e117 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Product Variations and Attributes](https://help.salesforce.com/s/articleView?id=commerce.comm_var_att_intro.htm&release=264.0.0&type=5 "Use variations to extend the range of products that you offer in your B2B store. For example, add size and color options to a tee shirt. Configure variations to be searchable in your stores and available in multiple languages.")
- [Product Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_product_sets_intro.htm&type=5&language=en_US)