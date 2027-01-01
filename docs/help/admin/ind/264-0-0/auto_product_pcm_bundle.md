---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b281cea6568f7277bb2bd333f873a18d0e886fe9c5b682fa7995d1b17353b67d
title: Product Bundles and Design Attributes in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_product_pcm_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_product_pcm_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79f5a7a7ffe31890dcbb0f426b89ba99c010c75917235e00dbccf8fb8ce39f42
description: Empower catalog management and product design teams at automotive companies to design and organize their product portfolio with versatility and ease using Product Catalog Management features. Product design teams define the key product attributes based on properties such as size, color, seasonality, customer profile, market segment, and more. They can also define the product hierarchy and design simple and bundled products. They also curate rules on product availability and qualification.
products:
  - Automotive
release: "264"
---
# Product Bundles and Design Attributes in Automotive Cloud

Empower catalog management and product design teams at automotive companies to design and organize their product portfolio with versatility and ease using Product Catalog Management features. Product design teams define the key product attributes based on properties such as size, color, seasonality, customer profile, market segment, and more. They can also define the product hierarchy and design simple and bundled products. They also curate rules on product availability and qualification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Assign your users the Product Catalog Management Designer permission set so that they can create attributes and bundles for products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note For detailed instructions on configuring Product Catalog Management, see [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US).

## Bundles

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41844e76">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41844e79">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to model standalone products that don’t have an associated product
                hierarchy.</p>
              <p style="margin-bottom:0;">A product record with the None product type represents a simple
                product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&amp;type=5&amp;language=en_US" target="_blank">Create simple products</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to model a group of products that are always sold
                together.</p>
              <p style="margin-bottom:0;">A product record with the Bundle product type represents a bundled
                product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&amp;type=5&amp;language=en_US" target="_blank">Create bundled products</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to ensure that sales teams can’t configure products or add
                products to a bundle during a sale.</p>
              <p style="margin-bottom:0;">A product record with the Configure During Sale
                as Not Allowed represents a static product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_conversion_of_simple_products.htm&amp;type=5&amp;language=en_US" target="_blank">Create static products</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to ensure that sales teams can’t configure products or add
                products to a bundle during a sale.</p>
              <p style="margin-bottom:0;">A product record with the Configure During Sale
                as Not Allowed represents a static product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_conversion_of_simple_products.htm&amp;type=5&amp;language=en_US" target="_blank">Create configurable products</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to add groups of components or individual components to a
                bundle.</p>
              <p style="margin-bottom:0;">A configurable product bundle must have a combination of product groups ad
                product components while a static product bundle must at least contain product
                components.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_creation_of_a_bundled_product_structure.htm&amp;type=5&amp;language=en_US" target="_blank">Structure bundles for static and configurable
                products</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to define the permissible quantities of products that are sold as
                part of product bundles.</p>
              <p style="margin-bottom:0;">Local cardinality is the default, minimum, and maximum
                quantity of an individual product in a product bundle. Group cardinality is the minimum and
                maximum quantity of the child components that can be added to a bundle.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality_and_group_cardinality.htm&amp;type=5&amp;language=en_US" target="_blank">Define the cardinality of products in bundles</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e76 ">
              <p>Neo Motors wants to define the method of selling products. </p>
              <p style="margin-bottom:0;">Product
                selling models define whether products are sold one-time or as
                subscriptions.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e79 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&amp;type=5&amp;language=en_US" target="_blank">Create product selling models and assign product
                selling models to products</a>
            </td>

          </tr>
        </tbody>
      </table>

## Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41844e241">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41844e244">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to model the attributes, characteristics, or properties of
                products.</p>
              <p style="margin-bottom:0;">An attribute definition represents an attribute that describes one or many
                products.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&amp;type=5&amp;language=en_US" target="_blank">Create attribute definitions</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to organize attributes into logical groups.</p>
              <p style="margin-bottom:0;">An attribute category represents a logical grouping of multiple attributes.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attribute_categories.htm&amp;type=5&amp;language=en_US" target="_blank">Create attribute categories and assign attributes
                to attribute categories</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to list the possible values of an attribute.</p>
              <p style="margin-bottom:0;">An attribute picklist is associated with an attribute definition.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_picklists.htm&amp;type=5&amp;language=en_US" target="_blank">Create attribute picklists and add picklist values
                to them</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to quickly assign a set of attributes to similar products.</p>
              <p style="margin-bottom:0;">A product classification is a template that holds a collection of attributes that
                describe products.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&amp;type=5&amp;language=en_US" target="_blank">Create product classifications and assign
                attributes to product classifications. Then, create products based on product
                classifications</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to specify the value of attributes in products.</p>
              <p style="margin-bottom:0;">A product attribute definition record represents the default value for an
                attribute of a product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&amp;type=5&amp;language=en_US" target="_blank">Configure the inherited attributes of products and
                choose default values for attributes in their product attribute
                definitions</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e241 ">
              <p>Neo Motors wants to specify that an attribute impacts the price of a product.
                Pricing designers can differentiate prices of products by using price impacting
                attributes in attribute-based price adjustment schedules.</p>
              <p style="margin-bottom:0;">Price impacting attributes help differentiate product prices in attribute-based
                price adjustment schedules.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41844e244 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&amp;type=5&amp;language=en_US" target="_blank">Set inherited attributes in products or product
                classifications as price impacting</a>
            </td>

          </tr>
        </tbody>
      </table>