---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f56cbc4b3f1ce678fee8df2ed53e9ddb266fd9cb494cbace3ce4ef59004307d
title: Add Product Specification to the Reference Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_add_product_specification_to_the_reference_product_model_292855.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_add_product_specification_to_the_reference_product_model_292855.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9fb1c8a11a6c6a202b78ef681a90606cb9e0892dcea038eb3b0301db26dddde
description: Products are also called a product specifications in Salesforce. A specification can be a single product or a product bundle with multiple child products. All these products are derived from the object types, and therefore inherit all the fields, attributes, and layout structures from the parent object.
products:
  - Energy and Utilities
release: "264"
---
# Add Product Specification to the Reference Product Model

Products are also called a product specifications in Salesforce. A specification can be a single product or a product bundle with multiple child products. All these products are derived from the object types, and therefore inherit all the fields, attributes, and layout structures from the parent object.

Before You Begin

- [Plan Your Energy & Utilities Products](https://help.salesforce.com/s/articleView?id=ind.energy_t_identify_your_energyutilities_products_292820.htm&release=264.0.0&type=5 "In an Energy & Utilities company, products typically consist of commodity and non-commodity items. Commodity items include services such as electricity, gas, or dual fuels which have associated standing charges and unit rates based on consumption. Non-commodity products are either physical devices, such as solar panels, which have a one-time charge associated with them, or services such as maintenance contracts that have a recurring charge associated with them.")

_HomeElectricitySaver_ is a commodity product example you can use to understand the workflow for adding new products to the reference product model. Here is the structure of HomeElectricitySaver.

**HomeElectricitySaver Product Specification**

![Home Electricity Saver Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/reference_product_catalog_object_type_hierarchy____home_electricity_saver.png)

## Add Commodity Product

Add a new commodity product specification to the reference product catalog.

In the reference product model, create Home Electricity Saver product with three cost components Unit Rate Day, Unit Rate Night, and Standing Charges:

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Follow the instructions in [Create Product Specifications in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&language=en_US) to create products with field values listed below:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note For Electricity, Gas, and Dual Fuel commodity products, enter the value Electricity, Gas, or Dual Fuel respectively in the **Sub Type** field. The **Sub Type** field is used to identify the type of product, which selects pricing calculations and flex cards that represent the hierarchy of the product. For example, the Dual Fuel product has two levels in its hierarchy: The first level of child products include Electricity and Gas. The second level of child products include Unit Rate and Standing Charges.
    
    - Home Electricity Saver
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Create Home Electricity Saver Product">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e172">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e178">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Product Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Home Electricity Saver</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Product Code</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">PD_HOME_ELECTRICITY_SAVER</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Product Description</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Home Electricity Saver </p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Product Family</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Electricity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Specification Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Product</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Object Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Commodity Commercial Object Type</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Specification Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Simple</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Status</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Orderable</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Commodity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Version Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Enter a date greater than selling start date.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Selling Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Selling End Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Fulfillment Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">End of Life Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Electricity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Meter Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Standard</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Distribution Region</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">Armagh</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e172 ">
                          <p style="margin-bottom:0;">Usage Attribute</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e178 ">
                          <p style="margin-bottom:0;">2000 (read only)</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Unit Rate Day
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Create Unit Rate Day Product">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e513">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e519">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Product Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Unit Rate Day</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Product Code</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">CC_UNIT_RATE_DAY_HES</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Product Family</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Electricity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Specification Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Product</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Object Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Unit Rate Object Type</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Specification Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Status</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Orderable</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Unchecked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Cost Component</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Version Start Date </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Enter a date greater than the selling start date.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Selling Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Selling End Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Fulfillment Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">End of Life Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Unit Rate</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Distribution Region</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">Armagh</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e513 ">
                          <p style="margin-bottom:0;">Usage Attribute</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e519 ">
                          <p style="margin-bottom:0;">2000 (read only)</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Unit Rate Night
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Create Unit Rate Night Product">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e824">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e830">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Product Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Unit Rate Night</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Product Code</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">CC_UNIT_RATE_NIGHT_HES</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Product Family</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Electricity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Specification Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Product</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Object Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Unit Rate Object Type</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Specification Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Status</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Orderable</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Unchecked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Cost Component</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Version Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Enter a date greater than selling start date.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Selling Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Selling End Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Fulfillment Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">End of Life Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Unit Rate</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Distribution Region</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">Armagh</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e824 ">
                          <p style="margin-bottom:0;">Usage Attribute</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e830 ">
                          <p style="margin-bottom:0;">2000 (Read Only)</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Standing Charges
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Create Standing Charges Product">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1135">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1141">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Product Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Standing Charges</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Product Code</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">CC_STANDING_CHARGES_HES</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Product Family</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Electricity</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Specification Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Product</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Object Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Standing Charges Object Type</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Specification Sub Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Status</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Orderable</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Unchecked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Type</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Cost Component</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Version Start Date </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Enter a date greater than the selling start date.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Active</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Selling Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Selling End Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Fulfillment Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">End of Life Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Leave blank</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Distribution Region</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">Armagh</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1135 ">
                          <p style="margin-bottom:0;">Usage Attribute</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1141 ">
                          <p style="margin-bottom:0;">30</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>

## Add Product Pricing

Add pricing to the product specification.

For more information about product pricing, see [Offer Pricing for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_offer_pricing_for_product_designer.htm&language=en_US).

In the reference product catalog, a list price with zero prices is added to all the products. These prices are not used in the product pricing calculations, however, it is added as the Digital Commerce API expects at least one list price entry. In the reference product model, all the product pricing is derived using the calculation matrices.

Add zero price list information for Home Electricity Saver and the child products Unit Rate Day, Unit Rate Night, and Standing Charges.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Follow the instructions in [Define Pricing Offers in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_pricing_for_offers_in_the_product_designer.htm&language=en_US) to add zero price lists with field values listed below:
    
    - Home Electricity Saver
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Pricing based on Distribution Region and Consumption Rate">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1496">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1502">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Price List</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">Default Price List</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Display Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">Based on distribution region and consumption</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Type </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">Charge</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Amount</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Currency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">GBP</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Recurring Frequency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">Monthly</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1496 ">
                          <p style="margin-bottom:0;">Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1502 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Unit Rate Day
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Unit Rate Day Pricing">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1640">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1646">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Price List</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Default Price List</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Display Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Based on distribution region and consumption</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Virtual Price</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Type </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Charge</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Amount</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Currency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">GBP</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Recurring Frequency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Monthly</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1640 ">
                          <p style="margin-bottom:0;">Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1646 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Unit Rate Night
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Unit Rate Night Pricing">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1799">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1805">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Price List</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Default Price List</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Display Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Based on distribution region and consumption</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Virtual Price</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Checked</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Type </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Charge</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Amount</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Currency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">GBP</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Recurring Frequency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Monthly</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1799 ">
                          <p style="margin-bottom:0;">Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1805 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Standing Charges
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Standing Charges Pricing">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1958">
                          <p style="margin-bottom:0;">Field</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e1964">
                          <p style="margin-bottom:0;">Value</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Price List</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">Default Price List</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Display Name</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">Based on distribution region and consumption</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Type </p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">Charge</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Amount</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">0</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Currency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">GBP</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Recurring Frequency</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">Monthly</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1958 ">
                          <p style="margin-bottom:0;">Start Date</p>
                        </td>

                        <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e1964 ">
                          <p style="margin-bottom:0;">Enter today's date and time</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>

## Add Product Structure

Create the product structure to set up the relationship between the products.

For the reference product catalog, Unit Rate Day , Unit Rate Night, and Standing Charges are child products of Home Electricity Saver.

1. In the App Launcher, go to All Items and click **Vlocity Product Designer**.
2. Click **Products** , and open Home Electricity Saver.
3. Click **Edit** next to the Home Electricity Saver.
4. Select **Product Structure**.
5. Drag and drop **Unit Rate Day** child product onto the layout to create a relationship. Make sure you select Unit Rate Day with product code CC\_UNIT\_RATE\_DAY\_HES
6. Edit the Relationship form with the following values for the **Unit Rate Day**:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Unit Rate Day Child Product Field Values">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2191">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2197">
                      <p style="margin-bottom:0;">Values</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Child Product</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Unit Rate Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Relationship Type</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Child</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Min Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Default Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Max Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Min Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Max Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Virtual Item</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2191 ">
                      <p style="margin-bottom:0;">Collapse Hierarchy</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2197 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Click **Done**.
8. Drag and drop **Unit Rate Night** child product to create the relationship. Make sure you select Unit Rate Day with product code CC\_UNIT\_RATE\_NIGHT\_HES
9. Edit the Relationship form with the following values for the **Unit Rate Night**:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Unit Rate Night Child Product Field Values">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2389">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2395">
                      <p style="margin-bottom:0;">Values</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Child Product</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Unit Rate Night</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Relationship Type</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Child</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Min Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Default Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Max Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Min Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Max Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Virtual Item</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2389 ">
                      <p style="margin-bottom:0;">Collapse Hierarchy</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2395 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                </tbody>
              </table>
10. Click **Done**.
11. Drag and drop **Standing Charges** as a child product. Make sure you select Standing Charges with product code CC\_STANDING\_CHARGES\_HES. Enter the following information for the Relationship form:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Standing Charges Product Field Values">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2578">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2584">
                      <p style="margin-bottom:0;">Values</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Child Product</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Relationship Type</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Child</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Min Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Default Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Max Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">1</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Min Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Max Children Quantity</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Virtual Item</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2578 ">
                      <p style="margin-bottom:0;">Collapse Hierarchy</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2584 ">
                      <p style="margin-bottom:0;">Unchecked</p>
                    </td>

                  </tr>
                </tbody>
              </table>
12. Click **Done**.

## Add Product Images

Make products more visually appealing to your customers by adding images.

Using the Attachments tab. you can upload files for an offering or specification, including images and documents. You can also show the product image across different channels. Previews of images and videos are shown in the Details tab for a product.

For detailed instructions, see [Add Attachments in the Product Designer.](https://help.salesforce.com/s/articleView?id=ind.comms_add_attachments_in_the_product_designer.htm&language=en_US)

## Add Pricing for a New Product to the Calculation Matrix

To make sure that the newly added product is correctly priced based on the attribute pricing, update the calculation matrix with the new product entries.

The Home Saver Electricity commodity product has three cost component products: Unit Rate Day, Unit Rate Night, and Standard Charges. These cost component products are priced based on the attribute Distribution Region. You have to update the prices in the calculation matrix for each of the combinations of the cost component product and distribution region values.

1. In the App Launcher, go to All Items and click **Calculation Matrices**.
2. Select **VEEDCSalesPricingMatrix**.
3. From the address bar, copy the record id for the **VEEDCSalesPricingMatrix** calculation matrix. For example, if the address bar has a URL `https://baseurl/lightning/r/vlocity_cmt__CalculationMatrix__c/a0h4x000006xQbLAAU/view`, the record id is `a0h4x000006xQbLAAU`.
4. Click **View Profile**, and select **Switch to Salesforce Classic**.
5. In the address bar, copy the record id to create a URL in the following format - `https://<baseurl>/<record-id>`.
    
    The **VEESCSalesPricingMatrix** record is displayed.
6. Scroll down to the **Vlocity Calculation Matrix Versions** section, and click the latest version of VEEDCSalesPricingMatrixV<latest-version>.
7. Click **Create New Version**.
8. In the **Table** section, under **Enter New Data for Inputs**, add the following information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add Pricing Data">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2922">
                      <p style="margin-bottom:0;">Source Product Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2928">
                      <p style="margin-bottom:0;">Source Product Code</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2934">
                      <p style="margin-bottom:0;">Characterstic Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2940">
                      <p style="margin-bottom:0;">Characterstic Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2946">
                      <p style="margin-bottom:0;">MRC</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2953">
                      <p style="margin-bottom:0;">NRC</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2959">
                      <p style="margin-bottom:0;">UP</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e2965">
                      <p style="margin-bottom:0;">CM</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Day</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_DAY_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.198</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Day</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_DAY_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.2</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Day</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_DAY_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.202</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Day</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_DAY_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.198</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Night</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_NIGHT_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.15</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Night</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_NIGHT_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.158</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Night</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_NIGHT_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.1602</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Unit Rate Night</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_UNIT_RATE_NIGHT_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.1633</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">kWh</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_STANDING_CHARGES_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Armagh</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.15</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_STANDING_CHARGES_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Chichester</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.19</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_STANDING_CHARGES_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Derby</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.2</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2922 ">
                      <p style="margin-bottom:0;">Standing Charges</p>
                    </td>

                    <td data-label="Source Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2928 ">
                      <p style="margin-bottom:0;">CC_STANDING_CHARGES_HES</p>
                    </td>

                    <td data-label="Characterstic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2934 ">
                      <p style="margin-bottom:0;">Distribution Region</p>
                    </td>

                    <td data-label="Characterstic Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2940 ">
                      <p style="margin-bottom:0;">Salisbury</p>
                    </td>

                    <td data-label="MRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2946 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="NRC" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2953 ">
                      <p style="margin-bottom:0;">0</p>
                    </td>

                    <td data-label="UP" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2959 ">
                      <p style="margin-bottom:0;">0.23</p>
                    </td>

                    <td data-label="CM" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e2965 ">
                      <p style="margin-bottom:0;">Day</p>
                    </td>

                  </tr>
                </tbody>
              </table>
9. Click **Save Data**.
10. Click **Edit** under the **Vlocity Calculation Matrix Version Detail** section.
11. Update the **Priority** with the same value as the **Version**.
12. Select **Enabled**.
13. Click **Save**.
14. Click **Switch to Lightning Experience**.

## Update Catalog

For the new product specification to be recognized by the Customer Acquisition Management application, add the product to the Catalog.

1. In the App Launcher, go to All Items and click **Catalogs**.
2. Follow the instructions in [Add Products to a Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_add_products_to_a_catalog.htm&language=en_US) to add **Home Electricity Saver** product to **Consumer Electricity Catalog** catalog. Use the following values for the fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add Products to the Catalog">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e3732">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29905e3738">
                      <p style="margin-bottom:0;">Values</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">Catalog Product Relationship Name</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Home Electricity Saver</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">Catalog</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Consumer Electricity Catalog</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">Product</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Home Electricity Saver</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">Effective Date</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Enter today's date</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">End Date</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Leave blank</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3732 ">
                      <p style="margin-bottom:0;">Is Active</p>
                    </td>

                    <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d29905e3738 ">
                      <p style="margin-bottom:0;">Checked</p>
                    </td>

                  </tr>
                </tbody>
              </table>

## Create and Assign Context Rules

Create and assign context rules to products in order to filter the offers based on an attribute value.

The Home Save Electricity product is available only for the standard meter type.

1. In the App Launcher, go to All Items and click **Vlocity Product Console**.
2. Follow the instructions in [Create Qualification Rule Sets](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&language=en_US) to assign **Standard Meters Only** rule set to the Home Electricity Saver product.
3. To finish, [Run Maintenance Jobs](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5 "When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.").