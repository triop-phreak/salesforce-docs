---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 912bbdc2f1f735d47867806553ce8801d8549859304a473db31b5a57ba95de26
title: How Product Information is Represented in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_product_taxonomy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_product_taxonomy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c849d4d3af14c7789a8a3b328830bc966590f3c482650cf45c8d4b05e4d6900f
description: Design standalone and bundled products for your customers. Organize and classify products in sophisticated hierarchies to increase their discoverability. Define and assign attributes to your products, and sell those products to your customers. Drive personalized sales negotiations by curating rules to define the eligible and available products for each customer.
products:
  - Manufacturing
release: "264"
---
# How Product Information is Represented in Manufacturing Cloud

Design standalone and bundled products for your customers. Organize and classify products in sophisticated hierarchies to increase their discoverability. Define and assign attributes to your products, and sell those products to your customers. Drive personalized sales negotiations by curating rules to define the eligible and available products for each customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In this example, we show how a manufacturer, Grande Robotics, organizes their product information by using Product Catalog Management in Manufacturing Cloud.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important For detailed instructions on configuring Product Catalog Management and performing some of the actions mentioned in this example, review the available resources on Product Catalog Management. See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US).

## Product Information

Define the products that you sell and the relationships between different products, products and their components, and products in a bundle.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e90">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e93">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e96">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to model its stock-keeping units.</p>
              <p style="margin-bottom:0;">A product has a commercial value and can be sold to a customer.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics, a factory automation manufacturer, creates a product record
              each for the Packaging Arm Robot Basic, Packaging Arm Robot High-Speed, and
              Packaging Arm Robot Ultra products that it sells.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to model standalone products that don’t have an associated
                product hierarchy.</p>
              <p style="margin-bottom:0;">A product record with the None product type represents a simple product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create simple products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics creates a simple product for Environmental Gas Sensor A1 that
              it sells as a standalone product.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to model a group of products that are always sold
                together.</p>
              <p style="margin-bottom:0;">A product record with the Bundle product type represents a bundled product. A
                bundled product has a root product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create bundled products. Structure the bundle by adding product components or
              product component groups to it.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics sells an Order Picking System that consists of the Order
              Picking Arm Robot, Robot Battery Pack, and Conveyor Belt Basic products. It creates
              a bundled product called Order Picking System. It adds the Order Picking Arm Robot,
              Robot Battery Pack, and Conveyor Belt Basic products as child components in the
              bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to ensure that sales teams can’t configure products or add
                products to a bundle during a sale.</p>
              <p style="margin-bottom:0;">A product record with the Configure During Sale as Not Allowed represents a
                static product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create static products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics defines the Environmental Gas Sensor A1 simple product as
              static because it doesn't want the sales team to configure the product during a
              sale.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to ensure that sales teams can configure products or add
                products to a bundle during a sale.</p>
              <p style="margin-bottom:0;">A product record with the Configure During Sale as Allowed represents a
                configurable product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create configurable products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics defines the Order Picking System bundled product as
              configurable. It wants to allow sales reps to add optional components such as spare
              belt covers to the bundle during a sale.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to define the permissible quantities of products that are
                sold as a part of product bundles.</p>
              <p style="margin-bottom:0;">Local cardinality is the default, minimum, and maximum quantity of an individual
                product in a product bundle. Group cardinality is the minimum and maximum quantity
                of the child components that can be added to a bundle.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Define the cardinality of products in bundles.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics sets a minimum quantity for Environmental Gas Sensor A1 product
              that it sells as a part of its Gas Safety System bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p style="margin-bottom:0;">A manufacturer procures components of a product from different tier-1 and tier-2
                suppliers. It wants to track how it can use different components to make various
                products.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create product related materials.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics maps the Arm Base, Arm Rotor, and Arm End Effector product
              components to the Order Picking Arm Robot product.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e90 ">
              <p>A manufacturer wants to model physical items of commercial value that are
                manufactured, delivered, sold to a customer, or installed as a part of another
                asset.</p>
              <p style="margin-bottom:0;">An asset is an instance of a product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e93 ">Create assets.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e96 ">Grande Robotics sells a Packaging Arm Robot Ultra RM0612 asset to a
              partner.</td>

          </tr>
        </tbody>
      </table>

## Product Attribute Information

Define the attributes, properties, and specifications of products. Classify attributes and assign them to similar products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e271">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e274">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e277">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to model the attributes, characteristics, or properties of
                products.</p>
              <p style="margin-bottom:0;">An attribute definition represents an attribute that describes one or many
                products. Manufacturers can assign an attribute to a product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Create attribute definitions.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">
              <p>Grande Robotics creates these attribute definition records to define conveyor
                systems and order management arm robots that Grande Robotics sells.</p>
              <ul>
                <li>Model</li>
                <li>Weight</li>
                <li>Energy Efficiency</li>
                <li>Picking Speed</li>
                <li>Packaging Speed</li>
                <li>Sorting Speed</li>
                <li>Belt Speed</li>
                <li>Belt Load</li>
                <li>Voice Activated</li>
                <li>Industry</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to organize attributes into logical groups.</p>
              <p style="margin-bottom:0;">An attribute category represents a logical grouping of multiple attributes.
                Manufacturers can assign multiple attributes to a product classification by using
                attribute categories.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Create attribute categories and assign attributes to attribute
              categories.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">
              <p>Grande Robotics creates an attribute category record to describe all its
                conveyor belt products called Conveyor Belt Category. It assigns these attributes in
                the attribute category.</p>
              <ul>
                <li>Model</li>
                <li>Weigh</li>
                <li>Belt Speed</li>
                <li>Belt Load</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to list the possible values of an attribute.</p>
              <p style="margin-bottom:0;">An attribute picklist represents a set of possible values for an attribute. An
                attribute picklist value represents a value for an attribute. You can associate an
                attribute picklist with an attribute definition.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Create attribute picklists and add picklist values to them.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">
              <p>Grande Robotics creates these attribute picklist records.</p>
              <ul>
                <li>Voice Activated (boolean data type)</li>
                <li>Industry (text data type)</li>
              </ul>
              <p>Here are the attribute picklist values for the Industry attribute
                picklist.</p>
              <ul>
                <li>Consumer Goods</li>
                <li>Manufacturing</li>
                <li>Transportation and Logistics</li>
                <li>Infrastructure</li>
                <li>Energy</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to quickly assign a set of attributes to similar
                products.</p>
              <p style="margin-bottom:0;">A product classification is a template that holds a collection of attributes that
                describe products. Products that are based on a product classification inherit all
                the attributes of the product classification. A product classification attribute
                record represents an attribute that’s assigned to a product classification.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Create product classifications and assign attributes to product
              classifications. Then, create products based on product classifications.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">
              <p>Grande Robotics creates a product classification for its conveyor belt products
                called “Conveyor Belts Classification”. It assigns all the attributes in the
                Conveyor Belt Category to the classification. Then, it assigns some other attributes individually.</p>
              <ul>
                <li>Industry</li>
                <li>Energy Efficiency</li>
              </ul>
              <p>Grande Robotics creates a product record for its new Sorting Conveyor Belt
                Ultra product. It creates the product record based on the Conveyor Belts
                Classification product classification. The Sorting Conveyor Belt Ultra product
                inherits these attributes.</p>
              <ul>
                <li>Model</li>
                <li>Weigh</li>
                <li>Belt Speed</li>
                <li>Belt Load</li>
                <li>Industry</li>
                <li>Energy Efficiency</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to specify the value of attributes in products.</p>
              <p style="margin-bottom:0;">Sometimes, some attributes of a product are specific to that particular product.
                Or, when a product is sold as a part of a bundle, certain attributes of the
                product have default values. Manufactures can set the default value of an
                attribute for a product. A product attribute definition record represents the
                default value for an attribute of a product.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Configure the inherited attributes of products and choose default values for
              attributes in their product attribute definitions.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">The Sorting Conveyor Belt Ultra product sold by Grande Robotics is only meant
              for the Transportation and Logistics industry. To specify this restriction, Grande
              Robotics configures the Industry inherited attribute for the Sorting Conveyor Belt
              Ultra product. It sets the default value of the Industry attribute as Transportation
              and Logistics.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e271 ">
              <p>A manufacturer wants to specify that an attribute impacts the price of a
                product.</p>
              <p style="margin-bottom:0;">Pricing designers can differentiate prices of products by using price impacting
                attributes in attribute-based price adjustment schedules.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e274 ">Set inherited attributes in products or product classifications as price
              impacting.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e277 ">Grande Robotics differentiates the prices all its products by industry. For
              instance, it sells the Environmental Gas Sensor A1 for US$ 300 to customers from the
              manufacturing industry and for $340 to customers in the energy industry. It sets the
              Industry attribute of the Environmental Gas Sensor A1 as price impacting.</td>

          </tr>
        </tbody>
      </table>

## Product Catalog Information

Organize the products in your portfolio with catalogs and categories. Define a sophisticated product organization hierarchy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e488">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e491">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e494">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e488 ">
              <p>A manufacturer wants to model a collection of products that it sells.</p>
              <p style="margin-bottom:0;">A catalog represents an assortment of similar products.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e491 ">Create catalogs.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e494 ">Grande Robotics creates a catalog called Conveyor Systems for all the conveyor
              systems that it sells and a catalog called Order Management Arm Robots for all the
              order management arm robots that it sells.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e488 ">
              <p>A manufacturer wants to organize products within a catalog into logical groups
                and subgroups.</p>
              <p style="margin-bottom:0;">A catalog can have multiple categories. A category can have multiple
                subcategories.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e491 ">Create categories and subcategories in catalogs.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e494 ">
              <p>Grande Robotics creates these categories within the Order Management Arm Robot catalog.</p>
              <ul>
                <li>Order Picking Robots</li>
                <li>Order Sorting Robots</li>
                <li>Order Packaging Robots</li>
              </ul>
              <p>Grande Robotics creates these subcategories within the Order Packaging
                Robots category.</p>
              <ul>
                <li>Entry Level Robots</li>
                <li>High Selling Robots</li>
                <li>Advanced Robots</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e488 ">
              <p style="margin-bottom:0;">A manufacturer sells its products under different brand names to differentiate
                the products by product usage and market segment.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e491 ">Create business brands.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e494 ">Grande Robotics sells its industrial safety products under its Westandrf Safety
              business brand.</td>

          </tr>
        </tbody>
      </table>

## Product Sale

Determine how you sell products to customers and what products customers are eligible to buy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e594">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e597">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44646e600">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e594 ">
              <p>A manufacturer wants to define the method of selling products.</p>
              <p style="margin-bottom:0;">Product selling models define whether products are sold one-time or as
                subscriptions.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e597 ">Create product selling models and assign product selling models to
              products.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d44646e600 ">The Packaging Arm Robot Basic product sold by Grande Robotics is sold one-time,
              not as a subscription. To specify this selling model, Grande Robotics creates a
              one-time product selling model and assigns the model to the Packaging Arm Robot
              Basic product.</td>

          </tr>

        </tbody>
      </table>