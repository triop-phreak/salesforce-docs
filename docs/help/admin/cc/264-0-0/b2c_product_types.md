---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12fd9d036e1ad5f2f8eba66fb3f060fdee9beeeaafa12a0cf87701977b03e8d8
title: Product Types and Variations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908b64c2f655a2c7bc5f17fad94787c20a358674a7dce70bc5a7899fb95d25da
description: B2C Commerce uses different types of products to support requirements for different storefront ordering information, such as size, color, and customization options. This page includes a series of tables. The first table gives an overview of each product type and subsequent tables illustrate how each product type relates to catalogs, inventory, pricing, promotion, and search.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Types and Variations in B2C Commerce

B2C Commerce uses different types of products to support requirements for different storefront ordering information, such as size, color, and customization options. This page includes a series of tables. The first table gives an overview of each product type and subsequent tables illustrate how each product type relates to catalogs, inventory, pricing, promotion, and search.

## Product Types Overview

Product types include: standard product, base product, variation group, variation product, product set, and product bundle.

This table describes how B2C Commerce product types are presented on the storefront, how they relate to inventory and availability, and how products within orders are recorded and analyzed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Other complexities, such as variation products with options in a product set, aren’t described here.

You can access catalog, category, and product details programmatically via the APIs and system attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e57">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e59">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e62">Active Data Calculation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e65">Availability</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Standard Product</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">Any product that is sold and shown alone and doesn’t have variations,
              such as different sizes or colors. If you include a standard product in a
              product set or product bundle, it's considered a set product or bundled
              product. Set products and bundled products aren’t a standard
              product.</td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">Calculated as a single product.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">Product is available based on the product inventory record.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Base Product</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">
              <p>A base product is a non-sellable product type that represents all the
                sellable variations of a product. For example, a shirt base product can
                have size and color as variation attributes. A shoe base product can have
                size, color, and width as variation attributes. Product variations are
                typically product attributes like size, color, style, and options.</p>
              <p>A product that represents all the variations for a particular product.
                For example, a specific style of t-shirt. </p>
              <p>A base product can't be purchased directly, only product variations with
                specific variation information can be purchased. For example, if a base
                product has color and size variation attributes, specify the color and
                size of a specific variant to purchase it.</p>
              <p style="margin-bottom:0;">If you have more than three variation attributes, consider using
                options.</p>
            </td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">For most metrics, calculated as the average of the variation
              products.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">
              <p> If a least one of its variants is orderable or in-stock, a base product
                us considered orderable or in stock. </p>
              <p style="margin-bottom:0;">If the base product has its own
                inventory record, then B2C Commerce calculates inventory values based on
                the base product's inventory record. The calculations don't include
                variation product inventory. If the Base product doesn't have its own
                inventory record, then B2C Commerce calculates the inventory values based
                on the inventory records of all the variants.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Variation Group</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">A variation group is a group of product SKUs that shares a common
              attribute, such as color or size. It always belongs to a base product and
              represents a group of variation products.</td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">For most metrics, calculated as the aggregation of the variants in the
              group.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">Calculated as the availability of any variants in the group.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Variation Product</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">
              <p>A product that is a specific variation. For example, a Vegas brand
                t-shirt in size 10, color blue is a product variation of the Vegas brand
                t-shirt base product.</p>
              <p style="margin-bottom:0;">Variation products associated with the same variation base product share
                most of the attributes defined for the product base product, but have
                their own product IDs and images.</p>
            </td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">For most metrics, not calculated.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">A variation product is considered orderable or in stock based on its
              inventory record.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Product Set</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">A product that includes several products that appear together and can be
              purchased together or separately. For example, an accessories kit that
              includes a hairbrush, comb, and mirror, each of which can also be bought
              separately. Another common example is an outfit, with a jacket, shirt, and
              pants, which can be purchased together or each item can be purchased
              separately.</td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">For most metrics, calculated as the average of products in the
              set.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">If at least one of the product set items is orderable or in-stock, a
              product set is considered orderable or in stock.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e57 ">Product Bundle</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e59 ">A product that includes several products that are only sold together.
              For example, a gaming bundle that includes a video game console and several
              games.</td>

            <td data-label="Active Data Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e62 ">Calculated as a single product. Identical to standard product
              calculations.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e65 ">
              <p>If a bundle has its own inventory record, a bundle is orderable or in
                stock only when both the bundle and the bundled products are
                available.</p>
              <p>If a bundle has its own inventory record and the Use Bundle Inventory
                Only option is selected in the inventory list, the bundle must be
                available. Bundled products are considered orderable and in stock even
                when products aren’t available. </p>
              <p style="margin-bottom:0;">If a bundle has no inventory record, only the records of bundled products
                are used to determine availability.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Import/Export, Inventory, and Options

This table describes how each product type is imported and exported to a catalog. You can also find a description of the inventory record, and product notes on options for each product type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e216">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e218">
              <p style="margin-bottom:0;">Catalog Object Import/Export</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e224">Inventory</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e227">
              <p style="margin-bottom:0;">Options</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Standard Product</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">&nbsp;</td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">Has a single inventory record</td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options can be configured and purchased.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Base Product</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">
              <p>Imported as the &lt;product&gt; element, based on the definition in
                catalogs.xsd.</p>
              <p>If a base product is imported without its variants, the products
                specified in the &lt;variants&gt; section remain related to the main. B2C
                Commerce unlinks other variants from the main, and they become normal
                products.</p>
              <p style="margin-bottom:0;">Deleting a base product doesn't delete the variants.</p>
            </td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">
              <p style="margin-bottom:0;">Doesn’t have an inventory record.</p>
            </td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options are defined in the base product, but only purchased with the
              variation product.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Variation Group</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">
              <p>Included within the &lt;product&gt; element under the &lt;variations&gt;
                block as a subelement called &lt;variation-groups&gt;.</p>
              <p style="margin-bottom:0;">Catalog import can assign variation groups from one base product to
                another in the same way that variation products are assigned to a
                different base product. </p>
            </td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">Doesn’t have an inventory record. Inventory is calculated as the sum of
              inventory of any of the variation products in the group.</td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options are defined in the base product, but only purchased with the
              variation product.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Variation Product</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">
              <p>If a variant product is imported without its base product, the product
                remains a variant.</p>
              <p style="margin-bottom:0;">A variation product has exactly one base product. You can't reliably
                change this ownership from one base product to another in a single import
                process. You can, however, release the relationship with one import
                process and establish the relationship with a subsequent import process.
              </p>
            </td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">
              <p>Has an inventory record.</p>
              <p style="margin-bottom:0;">However, some legacy variation products, configured before version 2.10,
                don't have an inventory record. In this case inventory levels are managed
                through the base product.</p>
            </td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options are defined in the base product, but only purchased with the
              variation product.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Product Set</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">
              <p style="margin-bottom:0;">If a set product is imported without its parent product set, it remains a
                member of the set.</p>
            </td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">The set doesn't have an inventory record, but all the products in the
              set have their own inventory records.</td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options can be configured and purchased for the product set or for each
              individual product in the set.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e216 ">Product Bundle</td>

            <td data-label="Catalog Object Import/Export" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e218 ">
              <p>If a bundled product is imported without its bundle, it remains a member
                of the bundle.</p>
              <p style="margin-bottom:0;">Deleting a bundle doesn’t delete the bundled products.</p>
            </td>

            <td data-label="Inventory" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e224 ">The product bundle has an inventory record and all products in the
              bundle have inventory records.</td>

            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e227 ">Options can be configured and purchased for the product bundle or for
              products within the bundle.</td>

          </tr>
        </tbody>
      </table>

## Pricing, Promotions, and Search

This table describes the pricing promotions and search setting options for each product type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e390">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e392">Pricing</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e395">Promotions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129472e398">Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Standard Product</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">Single price unless configured for options. Option prices are configured
              as part of the product option.</td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">Any standard product can have an associated promotion.</td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">
              <p>If the search preference Show Orderable Products Only is selected, only
                orderable products appear in the search results. Otherwise all products
                appear in the search results.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="b2c_product_types__note_xgz_tl1_2wb"><a name="b2c_product_types__note_xgz_tl1_2wb"><!-- --></a><span class="slds-text-title_caps">Note</span> This search
                    preference applies to all other product types as well.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Base Product</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">
              <p style="margin-bottom:0;">Base products can't be purchased. However, if you’re showing a base
                product, the price for the base product is calculated as the price of all
                variants. The calculated price is usually a price range.</p>
            </td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">
              <p>If you configure a base product as a discounted product, the discount
                applies to all variation products of the base product.</p>
              <p style="margin-bottom:0;">Base products can't be used as bonus products because they aren’t
                orderable. However, they can be used for choice of bonus product
                promotions.</p>
            </td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">
              <p>The base product only appears in search results if no slicing is used. In
                this case, it uses the information and images of the default
                variation.</p>
              <p style="margin-bottom:0;">If none of a base product's variants in the current search result is
                orderable, the base product doesn’t appear in search results </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Variation Group</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">
              <p>A variation group price is calculated as the price for all variants that
                are represented within a group. This calculation applies even if the base
                product has an entry in the price book.</p>
              <p style="margin-bottom:0;">This calculation is usually a price range.</p>
            </td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">Variation groups</td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">Variation group only appears in search results if no slicing is used and
              the variation group is assigned to the category.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Variation Product</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">Separate prices for all variation products. Option prices are configured
              as part of the product option.</td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">Variation products can have individual promotions that are managed
              separately.</td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">If slicing is used, the variation product appears in the search
              results.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Product Set</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">A product set has one price for the product set and separate prices for
              each of the products in the set. The product set price is always the sum of
              the product prices that make up the set. You can't set a product set price.
              If any of the individual products have a promotional price, the promotional
              price is used in the calculation of the product set price. </td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">A product set can't have promotions, because it isn't orderable, but the
              products within it can have promotions.</td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">If none of the products in the product set, as represented in the search
              results, are orderable, a product set doesn't appear in search
              results.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e390 ">Product Bundle</td>

            <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e392 ">One price for the bundle. Individual products within the bundle don't
              have prices.</td>

            <td data-label="Promotions" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e395 ">A product bundle has its own promotions, but the products within it
              can't.</td>

            <td data-label="Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d129472e398 ">A product bundle depends on its availability status to determine whether
              it appears in search results.</td>

          </tr>
        </tbody>
      </table>

- **[Create a Base Product](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_main_product.htm&release=264.0.0&type=5)**  
    To create a base product in B2C Commerce, you create a base product first, then assign variation products to it. Scenario 1
- **[Product Variations](https://help.salesforce.com/s/articleView?id=cc.b2c_product_variations.htm&release=264.0.0&type=5)**  
    Most products are available in a variation of sizes or colors. B2C Commerce represents all variations as a single product, called a base product.
- **[Create a Variation Product](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_variation_product.htm&release=264.0.0&type=5)**  
    Variation attributes can be Local or Shared. You create shared variation attributes in the scope of a B2C Commerce catalog, and apply them to some or all products of that catalog. You create local variation attributes for a specific product, and apply them only to that product.
- **[Variation Attribute Values](https://help.salesforce.com/s/articleView?id=cc.b2c_variation_attribute_values.htm&release=264.0.0&type=5)**  
    Define B2C Commerce variation products for a base product by creating a variation attribute.
- **[Assign Variation Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_assign_variation_attributes.htm&release=264.0.0&type=5)**  
    Assign attributes to B2C Commerce base product, groups, or products.
- **[Variation Groups](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_variation_groups.htm&release=264.0.0&type=5)**  
    A variation group is a B2C Commerce product type that represents a subset of a base product's variation products, such as all blue hiking boots in any size. Each variation group belongs to one base product, holds only one value per variation attribute, and derives its inventory from its member SKUs. Learn how variation groups handle unassigning and deleting, category assignment, and attribute inheritance from the base product, and how to apply them across your storefront.
- **[Create a Product Variation Group](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_product_variation_group.htm&release=264.0.0&type=5)**  
    Import variation groups or create variation groups in B2C Commerce.
- **[Configure Variation Groups Display Mode](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_variation_groups_display_mode.htm&release=264.0.0&type=5)**  
    Enable the display settings for variation groups in B2C Commerce.
- **[Variation Group Pricing, Inventory, and Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_variation_group_pricing_inventory_and_promo.htm&release=264.0.0&type=5)**  
    Assign promotions and pricing to B2C Commerce variations groups.
- **[Script API Support for Variation Groups](https://help.salesforce.com/s/articleView?id=cc.b2c_api_support.htm&release=264.0.0&type=5)**  
    The B2C Commerce Script API supports variation groups.
- **[Merchandise by Product Variations](https://help.salesforce.com/s/articleView?id=cc.b2c_merchandise_by_product_variations.htm&release=264.0.0&type=5)**  
    Variation Groups in B2C Commerce represent subsets of base products based on attributes like color or size, for example, all blue size-small items. Each variant must be its own product. Groups derive inventory from their SKUs, and function like sets or bundles in categories and promotions.