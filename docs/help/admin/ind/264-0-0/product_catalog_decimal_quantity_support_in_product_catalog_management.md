---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeae46cfe7f873af9ab8b694330cdc715ff2612e88076e47bfbf52b0a2e8c5f4
title: Decimal Quantity Support in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_decimal_quantity_support_in_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_decimal_quantity_support_in_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e55fb7b1d45f9f31b717efbf2817d3971d1e254c619bb4bc24880569c1fc1c3b
description: Define accurate product quantities for products that support decimal values. Based on the product's unit of measure (UOM), define the number of decimal places the product supports, with specific rounding methodologies.
products:
  - Revenue Cloud
release: "264"
---
# Decimal Quantity Support in Product Catalog Management

Define accurate product quantities for products that support decimal values. Based on the product's unit of measure (UOM), define the number of decimal places the product supports, with specific rounding methodologies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Accurately measure product quantities in different units of measure, such as grams, kilograms, meters, feet, seconds and minutes. Each unit of measure belongs to a particular class, such as weight, height, and size. The decimal quantity of product values honors the scale or rounding methodology defined on the unit of measure. You can specify the decimal value and rounding methodologies for product quantities based on their UOM.

Using decimal quantities to define products makes product management more effective, especially in industries such as processing, manufacturing, and healthcare, where precise measurements are crucial.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

In manufacturing and processing industry, accurate decimal quantities are critical. For example, a metal fabrication bundle may require 2.558 meters of steel, 1.25 kg of welding wire, and 0.8 liters of coating. Accurately managing these quantities ensures product quality, minimizes waste, and optimizes resource utilization.

Pharmacies and healthcare providers often manage fractional dosages like 0.5 tablets or 1.75 ml. Ability to handle accurate decimal quantities are crucial for patient safety and treatment efficacy.

## Scaling and Rounding Methodology

Optimize numerical data by reducing the number of decimal places. Scaling specifies the limit on the number of decimal places and the rounding methodology adjusts the number accordingly. The rounding methods available are Up, Down, and Nearest.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

The value of scale must be greater than or equal to zero. If the scale is defined, then defining the rounding method is required, and vice versa.

If you receive an error when entering decimal values for quote line item quantities, verify that the DecimalQuantityDesigntime permission set is assigned and that the product has a unit of measure defined. For more details, see [How to Update Quote Line Item Quantity with Decimal Values](https://help.salesforce.com/s/articleView?id=005093844&type=1&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d96235e92">
                <p>Rounding method</p>
              </th>
              <th class="slds-cell-wrap" scope="col" id="d96235e98">
                <p>Example</p>
              </th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Rounding method" headers="d96235e92">
                <p>​​Up: If the number of decimals in the original value exceeds the specified
                  scale, this method rounds up the final decimal within the specified scale to the next
                  higher value.</p>.
              </td>
              <td class="slds-cell-wrap" data-label="Example" headers="d96235e98">
                <p>Number = 2.54632</p>
                <p>Scale = 3</p>
                <p>Final = 2.547. </p>
                <p>Here, the value of the third decimal place is increased to the next higher value.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Rounding method" headers="d96235e92">
                <p>Down: If the number of decimals in the original value exceeds the specified scale,
                  this method retains the value of the final decimal within the specified scale.</p>
              </td>
              <td class="slds-cell-wrap" data-label="Example" headers="d96235e98">
                <p>Number = 2.54632</p>
                <p>Scale = 3</p>
                <p>Final = 2.546. </p>
                <p>Here, the value of the third decimal place didn't change.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Rounding method" headers="d96235e92">
                <p>Nearest: If the number of decimals in the original value exceeds the specified scale,
                  this method either rounds up the final decimal within the specified scale to the next
                  higher value, or retains the value of the final decimal within the specified scale.
                </p>
              </td>
              <td class="slds-cell-wrap" data-label="Example" headers="d96235e98">
                <p>Number = 2.54632</p>
                <p>Scale = 3</p>
                <p>Final = 2.546. </p>
                <p>Here, the value of the third decimal place didn't change because the value of the
                  fourth decimal place was less than or equal to four.</p>
                <p>Number = 2.54689</p>
                <p>Scale = 4</p>
                <p>Final = 2.5469.</p>
                <p> Here, the value of the fourth decimal place is increased because the value of the
                  fifth decimal place is greater than or equal to five.</p>
              </td>
            </tr>
          </tbody></table>

- **[Create a Unit of Measure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_unit_of_measure.htm&release=264.0.0&type=5)**  
    Capture accurate product quantities by defining the number of decimal places the product supports, with specific rounding methodologies.

#### See Also

- [View and Edit Quotes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_quotes.htm&release=264.0.0&type=5 "Use the Transaction Line Editor or Sales Transaction Line Editor to add, configure, and price quotes in Revenue Cloud. These editors provide a centralized workspace to manage product selections, apply discounts, and verify pricing details before final submission.")
- [View and Edit Orders in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_orders.htm&release=264.0.0&type=5 "The order page lists product and pricing details. Use this workspace to add, remove, and manage products within your transactions.")
- [Unit Of Measure Inheritance and Rounding Values](https://help.salesforce.com/s/articleView?id=ind.dro_unit_of_measure_inheritance_and_rounding_values.htm&release=264.0.0&type=5 "During decomposition, the fulfillment order product inherits the unit of measure from the related technical product. During technical assetization, the fulfillment asset inherits the unit of measure from the corresponding fulfillment order line item.")