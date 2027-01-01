---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baad935add2f5d71d1c3a5dbb1abfe7f047c756789302f962ba990bbc45fa7d0
title: Understand the Reference Product Model in Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_understand_the_reference_product_model_in_customer_acquisition_managementfor_energyutilities_289744.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_understand_the_reference_product_model_in_customer_acquisition_managementfor_energyutilities_289744.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f66a29035f37101fcbb22f443a3739ccd642ed6e27794c5ff3b1c73e629a6f88
description: The Customer Acquisition Management application comes preconfigured with a sample product model. This model follows the best practice guidelines for implementing products within the Energy & Utilities Cloud.
products:
  - Energy and Utilities
release: "264"
---
# Understand the Reference Product Model in Customer Acquisition Management

The Customer Acquisition Management application comes preconfigured with a sample product model. This model follows the best practice guidelines for implementing products within the Energy & Utilities Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

The reference product model is not the only way to configure products. You can choose to implement your products according to your business requirements. Consider working with a Salesforce Implementation Partner when planning your product catalog.

You can use this product model to:

- Understand the working of the Customer Acquisition Management application.
- Extend and configure the reference model structure used by the Energy & Utilities Cloud, and set up your own product catalog.
    
    You can modify and configure the reference product model to suit your business requirements.
- Understand the product model creation process if you want to define your own product model.
    
    Use the reference product model as a template and start building your own from there.

## Object and Object Type Hierarchy in Customer Acquisition Management

An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Object types are like Salesforce record-types but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.

The reference product model structure is derived from the standard Product2 object and has the following hierarchical object types.

**Reference Product Model Object Hierarchy**

![The reference product model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy__2_.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Reference Product Model for Objects">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17585e113">
              <p style="margin-bottom:0;">Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17585e119">
              <p style="margin-bottom:0;">Object Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17585e125">
              <p style="margin-bottom:0;">Attributes</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17585e131">
              <p style="margin-bottom:0;">Attribute Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">
              <p style="margin-bottom:0;">Product2 Object</p>
            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">
              <p style="margin-bottom:0;">All product sub-objects are derived from the root Product2 object. The new product attributes defined for the reference product catalog and added to the Product2 Object are listed in the Attributes column.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Distributed Region</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p style="margin-bottom:0;">Defines the distributed region where the Energy &amp; Utilities company provides services. This attribute is used to filter the product offers based on customer location.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">

            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">

            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Meter Type</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p style="margin-bottom:0;">Lists the meter types supported by the Energy &amp; Utilities company. This attribute filters the product offers based on the meter type supported by the customer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">

            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">

            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Usage Attribute</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p style="margin-bottom:0;">Monthly user consumption of a product. This attribute filters the product offers based on the customer's consumption</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">
              <p style="margin-bottom:0;">Base Generic Object Type</p>
            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">
              <p style="margin-bottom:0;">A prime object from which all the other objects descend.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">

            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">
              <p style="margin-bottom:0;">Commodity Commercial Object Type</p>
            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">
              <p style="margin-bottom:0;">Parent object type of all the Commodity product specifications. The commodity attributes section in Layout Management includes all three inherited attributes: distributed region, meter type, and usage attribute.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Usage Attribute</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p style="margin-bottom:0;">The <strong class="uicontrol">Usage Attribute</strong> is a read-only attribute with the default value set to 1.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">
              <p style="margin-bottom:0;">Cost Component Object Type</p>
            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">
              <p style="margin-bottom:0;">Parent object type of all the cost-related product specifications. This object consists of two sub-types:</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Standing Charges Object Type</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p>Represents the standing charge cost component of a commodity product. It is also known as access charge, daily fee, or network charge in different parts of the world. The Object layout contains two commodity attributes- Usage Attribute and Distribution Region. The Usage Attribute is a read-only attribute with the default value set to 30. </p>
              <p style="margin-bottom:0;">Standing Charges are generally calculated for one month, therefore, the value of <strong class="uicontrol">Usage Attribute</strong> is set to 30 days. In the case of yearly Standing Charges, change the value of <strong class="uicontrol">Usage Attribute</strong> to 365.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">

            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">

            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">
              <p style="margin-bottom:0;">Unit Rate Object Type</p>
            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">
              <p>Represents the unit rate cost component for a commodity product. It determines how much will be charged per unit of the commodity consumed. The Object layout contains two commodity attributes - Usage Attribute and Distribution Region. The Usage Attribute is a run-time configurable attribute with a default value set to 2000.</p>
              <p style="margin-bottom:0;">The 2000 kWh is assumed as the default average monthly consumption value for pricing calculations. Users can enter the consumption value in the UI at run-time. The pricing is then calculated based on user-entered value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e113 ">
              <p style="margin-bottom:0;">Non-Commodity Commercial Object Type</p>
            </td>

            <td data-label="Object Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e119 ">
              <p style="margin-bottom:0;">Parent Object Type of all add-on product specifications.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e125 ">

            </td>

            <td data-label="Attribute Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17585e131 ">

            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

Each of the sub-objects derives these attributes from the parent Product2 object through dynamic inheritance. These attributes are then individually added to the layouts of each sub-object type. To learn more about creating objects and layouts, see [Create Object Types in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&language=en_US).

## Electricity Product Catalog in Customer Acquisition Management

The reference product model comes preloaded with a set of sample electricity products which represents commonly available products in the Energy & Utilities Industry.

![Reference product model comes preloaded with a set of sample electricity products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____electricity_product_catalog.png)

Here is a detailed structure of the Green Energy Product. All the other electricity products are modeled similarly.

![Detailed structure of the Green Energy Product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____green_energy_product.png)

## Gas Product Catalog in Customer Acquisition Management

The reference product model comes preloaded with a set of sample gas products.

![The reference product model with preloaded sample gas products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____gas_product_catalog.png)

## Dual Fuel Product Catalog in Customer Acquisition Management

The reference product model comes preloaded with a set of sample dual fuel products.

![Reference product model with a set of sample dual fuel products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____dual_fuel_product_catalog.png)

## Product Pricing in Customer Acquisition Management

Each of the commodity products in the reference model is priced using a combination of [Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing.htm&language=en_US) and [Enable Usage Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&language=en_US). The products are priced at the individual child product level.  Prices for each combination of product and distribution region are stored in the calculation matrix VEEDCSalesPricingMatrix, and are processed by its associated calculation procedure VEEDCSalesPricingProcedure.