---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d9d6a4c1b04177f10b0aabdf54d400aeef9ec43c785743820c3ce9ce8063c0
title: Update Usage Quantity of a Product Using an Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_update_usage_quantity_of_a_product_using_an_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_update_usage_quantity_of_a_product_using_an_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3f5f94d98d97f42d55829cccf7c7b33e47004b14c76d8bce6de61219e1978ca
description: The usage quantity attribute with the attribute binding configured on it enables you to update the usage quantity of an Industries Cart line item at runtime. Updating the usage quantity of a line item helps to reprice and calculate the usage total price of a product. The default usage price is always set to zero until you update the usage quantity in Industries Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Usage Quantity of a Product Using an Attribute

The usage quantity attribute with the attribute binding configured on it enables you to update the usage quantity of an Industries Cart line item at runtime. Updating the usage quantity of a line item helps to reprice and calculate the usage total price of a product. The default usage price is always set to zero until you update the usage quantity in Industries Cart.

Follow the workflow below to create an attribute binding and to update the usage quantity of a product in the Industries Cart:

1. Creating an Attribute Category.
2. Creating an Attribute.
3. Creating a New Vlocity Object.
4. Creating an Attribute Binding.
5. Applying Attribute Binding to a Product.
6. Updating Usage Quantity in Industries Cart.

## Create an Attribute Category for Usage Quantity

Before creating an attribute, create an attribute category for usage pricing charges.

1. From the App Launcher, search for Vlocity Attribute Category and open it.
2. Click **New**.
3. In the Vlocity Attribute Category page, enter the required information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Fields for Attribute Categories">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e140">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e146">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e140 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e146 ">
                      <p style="margin-bottom:0;">Enter a name for the attribute category, for example, <kbd>Usage</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e140 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e146 ">
                      <p style="margin-bottom:0;">Enter code, for example, <kbd>ACAT_USAGE</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e140 ">
                      <p style="margin-bottom:0;">Display Sequence</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e146 ">
                      <p style="margin-bottom:0;">Enter the sequence in which you want the attribute category to appear, for example, <kbd>2</kbd>. The value you enter here should be a unique value across all attribute categories.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e140 ">
                      <p style="margin-bottom:0;">Applicable Types</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e146 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">Product2 </strong>from the Available list and move it to the Chosen list.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e140 ">
                      <p style="margin-bottom:0;">Applicable Sub-Type</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e146 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">Product Attribute</strong> from the list.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Click **Save**.
    
    An attribute category called **Usage** is created.
5. Create an Attribute for Usage Quantity.

## Create an Attribute for Usage Quantity

Create an attribute for usage pricing charges.

1. Go to Vlocity Product Console, and in the **Foundation** panel, click the plus icon next to Attribute.
2. Enter the required information.
    
    For field information, see [Create Attributes in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_attributes_in_the_product_console.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decision. Attributes can include product characteristics.").
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Attributes">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e337">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e343">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Enter a name for the attribute, for example, <kbd>Usage Quantity</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Enter a code, for example, <kbd>ATT_USAGE_QTY</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Select the Checkbox.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Attribute Category</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Select an attribute category to which you want to link the attribute, for example, <kbd>Usage</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Value Type</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Select a value type from the list, for example, <kbd>Number</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Display Sequence</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Enter a sequence number in which the attribute should appear within the attribute category, for example, <kbd>2</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e337 ">
                      <p style="margin-bottom:0;">Filterable</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e343 ">
                      <p style="margin-bottom:0;">Select the checkbox.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Click **Save**.
4. Click the **Applicable Objects** facet on the left.
5. Notice that the Product2 Object checkbox is selected.
6. Click **Save**.
    
    A new attribute, **Usage Quantity** is created.
7. Create a New Object for Usage Quantity.

## Create a New Object for Usage Quantity

You can use the OrderItem Vlocity object and one of its fields, for example, Usage Quantity, for attribute binding. If there is no OrderItem object in your system, follow the steps to create a new OrderItem object, and assign a field for attribute binding.

1. Go to the app Launcher, search for **Vlocity Objects and Object Types** and open it.
2. Click **New**.
    
    The **New Vlocity Object or Object Type** dialog box is displayed.
3. Select **Object** in the Select Record Type option.
4. Click **Next**.
5. Enter the required information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="New Object">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e617">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e623">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e617 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e623 ">
                      <p style="margin-bottom:0;">Enter a name for the new object, for example, <kbd>Order Item Binding</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e617 ">
                      <p style="margin-bottom:0;">Object API Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e623 ">
                      <p style="margin-bottom:0;">Enter a name for the Object API, for example, <strong class="uicontrol">OrderItem</strong>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e617 ">
                      <p style="margin-bottom:0;">Mode</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e623 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">Record Type</strong>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e617 ">
                      <p style="margin-bottom:0;">Record Type Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e623 ">
                      <p style="margin-bottom:0;">Enter <kbd>OrderItem</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e617 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e623 ">
                      <p style="margin-bottom:0;">Select the checkbox.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.
    
    A new Object, Order Item Binding is created.
7. Create an Attribute Binding for Usage Quantity.

## Create an Attribute Binding for Usage Quantity

The Attribute Binding binds an attribute to the usage quantity field so that when you change the attribute's value, you change the field's value as well. This enables you to update the usage quantity of an Industries CPQ Cart line item which in turn updates the usage pricing of the product.

1. From the app Launcher, search, and open **Vlocity Attribute Categories**.
2. Click on the attribute for which you want to create attribute binding, for example, **Usage Quantity**.
3. Click the **Related** tab.
4. Click **New**.
5. Enter the required information.
    
    ![Attribute Binding](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_04_06_at_6_07_27_pm.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Attribute Bindings">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e838">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75016e844">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e838 ">
                      <p style="margin-bottom:0;">Attribute Binding Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e844 ">
                      <p style="margin-bottom:0;">Enter the name of the attribute binding, for example, <kbd>Usage Quantity Binding</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e838 ">
                      <p style="margin-bottom:0;">Vlocity Attribute</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e844 ">
                      <p style="margin-bottom:0;">Search for and select the attribute that you want to use for attribute binding, for example, <kbd>Usage Quantity</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e838 ">
                      <p style="margin-bottom:0;">Object Class</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e844 ">
                      <p style="margin-bottom:0;">Search for and select the object type that is associated with the field name to which you want to bind the item, for example, <kbd>OrderItem</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e838 ">
                      <p style="margin-bottom:0;">Field Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75016e844 ">
                      <p style="margin-bottom:0;">Enter the field name, <kbd>vlocity_cmt__UsageQuantity__c.</kbd> This field exists as part of the managed package. You can also create a new field and assign it for attribute binding. This is the field where the usage quantity is updated at runtime.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.
    
    An attribute binding is created for updating the usage quantity at runtime.
    
    After you set this up, any product using Usage Pricing will need this attribute assigned to it. This allows for forecasted quantities to be used in usage totals.
7. Apply an Attribute Binding to a Product for Usage Quantity.

## Apply an Attribute Binding to a Product for Usage Quantity

To apply attribute binding to a product:

1. From the App Launcher, search for **Vlocity Product Console** and open it.
2. Search for the product to which you want to assign an attribute that has an attribute binding configured on it.
3. Click the **Attributes and Fields** facet.
4. Click **Assign Attributes/Fields**.
5. Select the attribute you created, for example, **Usage Quantity**.
6. Click **Assign**.
    
    The attribute binding is associated with the product.
7. [Update Usage Quantity in Industries CPQ Cart](https://help.salesforce.com/s/articleView?id=ind.comms_update_usage_quantity_in_industries_cpq_cart.htm&release=264.0.0&type=5 "You can update the usage quantity using the attribute field on the Cart line item. This procedure applies to Opportunities, Orders, and Quotes.").