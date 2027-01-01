---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 667269bc0b87bda05e76d6a64e5f674784bab0fb261001a4c1cbe0d28598225c
title: Create Attribute Categories in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_attribute_categories_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_categories_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b5a7aeceb849513af6d6f767435ff1e76c40e4a352c870012371ad66adb582c
description: Use attribute categories to group product attributes. They also appear as headings at runtime in Industries Cart’s Filter and Configuration windows.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Attribute Categories in the Product Designer

Use attribute categories to group product attributes. They also appear as headings at runtime in Industries Cart’s Filter and Configuration windows.

This information is for the Product Designer. For the Product Console, see [Create New Product Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_product_attribute_categories.htm&release=264.0.0&type=5 "Attribute categories group attributes. They also appear as headings at run time in Industries Cart’s Filter and Configuration windows. Attribute categories are required to create product attributes. The type of attribute is defined at the Attribute Category level. You must create Attributes Categories before adding new attributes to the category.").

Attribute categories are required to create product attributes. You define the type of attribute at the Attribute Category level.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Smartphones and Wearables Attribute Categories

As the product modeler, Monique has attributes that are common to both smartphones and wearables, so she creates the SmartDevices attribute category. But smartwatches have options that phones don't have, so she creates a Wearables category.

These categories are general to types of products rather than specific to a particular brand or model. She associates the categories with the Base Product object in her product catalog so that they’re inherited by all child objects, including the Smartphone and Smart Wearable objects.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Commodity Commercial Offers and Commodity Cost Components Attribute Categories

As the product modeler, Monique has some attributes that are present in commercial offers and others that are present in the components of those offers. So she creates two attribute categories: Commodity Commercial Offers and Commodity Cost Components.

These categories are general to types of products rather than specific to a particular product. She associates the categories with the Base Commodity object in her product catalog so that they’re inherited by all child objects, including the Commodity Offer and Commodity Component objects.

To create an attribute category:

1. From the Vlocity Product Designer app, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Vlocity Attribute Categories**.
    
    The Vlocity Attribute Categories page opens with a list of attribute categories.
    
    ![The Vlocity Attribute Categories item highlighted in the Product Designer menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_attributes_categories_menu_upc.png)
2. Click New.
    
    The New Vlocity Attribute Category dialog box opens.
    
    ![Example of the New Vlocity Attribute Category dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_new_attribute_category_upc.png)
3. In the New Vlocity Attribute Category dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212384e135">
                  <p style="margin-bottom:0;">Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212384e141">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p>Enter a name for the attribute category.</p>
                  <p style="margin-bottom:0;">This name is shown at runtime in Industries Cart’s filter and configuration windows.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p style="margin-bottom:0;">This description is used only during design-time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Applicable Types</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p style="margin-bottom:0;">Select&nbsp;Product2.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Applicable Sub Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p>Select one of the following:</p>
                  <ul>
                    <li>
                      <p>Product Attribute — For Product records. Only Attribute categories set to Product Attribute are available in Entity Filter Conditions in <a href="https://help.salesforce.com/s/articleView?id=ind.comms_entity_filters_overview.htm&amp;release=264.0.0&amp;type=5" title="Each rule may have an entity filter, which filters out the orders on which to run, and a rule action, which defines what the rule does. Therefore, entity filters are also called rule action filters or rule filters. Rules use entity filters to determine which items in an order are subject to the rule action. Rules can contain one filter or many filters, depending on the business logic that the rule implements. Filters are reusable. For example, as part of a promotion, you might create a filter to identify premises where the service activation date is 45 days or less. After a filter is created, it's available for use in any rule that requires it.">Entity Filters</a>.</p>
                    </li>

                    <li>
                      <p>Profile Attribute — For Profile records. Profile attributes are used with </p>
                    </li>

                    <li>
                      <p>Inventory Item — For attributes to set up housing filters.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Display Sequence</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p>Enter a unique number to indicate the sequence in which the category is displayed on the record detail page.</p>
                  <p>It orders the attribute category in Industries Cart’s filter and configuration windows.</p>
                  <p style="margin-bottom:0;">Use a sequence of 10, 20, 30 so that you can add to the sequence at a later time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p style="margin-bottom:0;">Indicate that the category is in use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Filterable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p style="margin-bottom:0;">If enabled, use the attribute category to filter products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e135 ">
                  <p style="margin-bottom:0;">Status</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212384e141 ">
                  <p style="margin-bottom:0;">Set and track the lifecycle status of the attribute category.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.

[Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.")