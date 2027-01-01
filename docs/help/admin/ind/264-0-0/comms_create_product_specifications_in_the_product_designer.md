---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a74bb3368967bf4df20bba5d94be9a08f0d368a47e8052866aed6200e125b12
title: Create Product Specifications in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_product_specifications_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a871d2f5dac308052d1a5266a2827ee11574a139bd3932868987ba60019aec
description: A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Product Specifications in Product Designer

A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.

Before You Begin

- Create the required object types. See [Create Object Types in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&release=264.0.0&type=5 "An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.").
- Review [Product Specifications and Characteristics for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_product_specifications_and_characteristics_for_product_designer.htm&release=264.0.0&type=5 "A product specification is a fundamental entity for which you define parameters (attributes or fields), such as bundling, pricing rules, fulfillment rules, and compatibility rules.").

This information is for the Product Designer. For the Product Console, see [Create a Product Specification in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_specification_in_the_product_console.htm&release=264.0.0&type=5 "You create product specifications from the object types. All fields, attributes, and layouts defined at the object type level are inherited by product specifications. For product specifications, you set values for the attributes and fields defined for the object type.").

An object type has a one-to-many relationship with a product specification. In other words, you can create many product specifications from the same object type. For example, for the Smart Phone object type, you can create iPhone and Samsung Galaxy product specifications.

After you create a product specification, specify values for the attributes and fields defined for the object type.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: iPhone Specification

After Monique creates the Smart Phone and Smart Wearable objects, she creates a product specification for each: an iPhone specification and an Apple Watch specification.

![an iPhone specification and an Apple Watch specification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_object_product_offer_hierarchy_phone_sample.png)

The Smart Device object has a layout with a section with the model, size, storage, color, operating system, and processor attributes. The iPhone product specification inherits its layout with the same fields and attributes.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example: Standing Charge and Unit Rate Specifications

After Monique creates the Commodity (root base, category base, product, and child product) object types, she creates product specifications for them. She creates a Fixed Energy product based on the Commodity Offer object, a Standing Charge product based on the Standing Charge Component object, and a Unit Rate product based on the Unit Rate Component object.

![Object Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/energyproducts.png)

The object type hierarchy isn’t the same as the product hierarchy in bundles. Later when Monique creates the Fixed Energy product bundle, the Standing Charge and Unit Rate are child products.

1. From the Product Designer, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Products**.
2. If the view isn’t **All Products**, click the menu, and select **All Products** from the list.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    We recommend that you make **All Products** the default view. After you select **All Products**, click the pin icon to make it the default view.
    
    ![All products default view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_spec_prod_view_upc.png)
3. Click **Create New Product**.
4. In the New Product: Class page, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165237e197">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165237e203">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Product Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>Enter a name for the product.</p>
                  <p>Example: iPhone</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The pipe symbol ( | ) and single quotes (') are not supported in the product name. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Product Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>Enter a unique code for the product. At runtime in the Industries Cart, the Product Details window shows this code.</p>
                  <p style="margin-bottom:0;">Example: C-DPP-001</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Product Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Enter a description that is shown at runtime in the Product Details window of Industries Cart. It's also searchable in the Search dialog.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Product Family</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>Select a group of products that this specification belongs to.</p>
                  <p>Leave this field blank if this specification doesn't fit into a product family or if you don't use product families.</p>
                  <p style="margin-bottom:0;">If the Product Family list doesn’t show all active values, click <strong class="uicontrol">Refresh Tab </strong>from the tab menu for a product.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Specification Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Select from a specification type or offering. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuration_for_offer_specification_realization.htm&amp;release=264.0.0&amp;type=5" title="Product specifications and offers can be simple (stand-alone) or part of a bundle. Offers can be associated with object types or product specifications.">Configuration for Offer Specification Realization</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Product Spec</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>This field is reserved for the Offer Specification Realization functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_configuration_for_offer_specification_realization.htm&amp;release=264.0.0&amp;type=5" title="Product specifications and offers can be simple (stand-alone) or part of a bundle. Offers can be associated with object types or product specifications.">Configuration for Offer Specification Realization</a>.</p>
                  <p style="margin-bottom:0;">Select a product specification for an offering. You can only select this option if Specification Type is set to Offer.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Object Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>Enter the name of the object type and select from the list.</p>
                  <p style="margin-bottom:0;">Example: Smart Phone</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Specification Sub Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>This field is reserved for the Offer Specification Realization functionality.</p>
                  <p>Select one of the following types or leave it blank for backward compatibility. If blank, the product is treated as a bundle and can have child specifications.</p>
                  <ul>
                    <li>
                      <p>Simple — The product doesn’t have child specifications and can’t be associated with another product specification. It can be a child of a bundle product specification and can refer to an object type. In the Structure view, it can’t be set as a <strong class="uicontrol">Virtual Item</strong>.</p>
                    </li>

                    <li>
                      <p>Bundle — The product can have child specifications and refer to an object type. In the Structure view, it can be set as a <strong class="uicontrol">Virtual Item</strong> when the specification is a child of a parent specification. But it can’t be virtual when the specification is a root product in a bundle.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Help Text</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Enter the text that displays at runtime in the Industries Cart if users hover over the information icon (lowercase letter “i”).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Status</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">This field is a customer-defined.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Orderable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">For product specifications, this field is typically not checked. An offering for the product specification is what is orderable.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">This field is customer-defined. Use it to classify products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Version Label</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>This field is reserved for Versioning functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&amp;release=264.0.0&amp;type=5" title="A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.">Product Versioning Start and End Dates</a>.</p>
                  <p style="margin-bottom:0;">Enter a value to indicate a new version, such as v2.0. You can only set this field if Specification Type is set to Product or Offer.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Version Start and End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>This field is reserved for Versioning functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&amp;release=264.0.0&amp;type=5" title="A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.">Product Versioning Start and End Dates</a>.</p>
                  <p style="margin-bottom:0;">Enter a date or date range when the new version is available. The dates for different versions of a specification can’t overlap. You can only set this field if Specification Type is set to Product or Offer.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Lifecycle Status</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>This field is reserved for Versioning functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&amp;release=264.0.0&amp;type=5" title="A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.">Product Versioning Start and End Dates</a>.</p>
                  <p>Set and track the lifecycle status of the specification. You can only set this field if Specification Type is set to Product or Offer.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png" alt="Warning"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="comms_create_product_specifications_in_the_product_designer__note_a51c3b7e71e22489cdedf94ed987a195"><a name="comms_create_product_specifications_in_the_product_designer__note_a51c3b7e71e22489cdedf94ed987a195"><!-- --></a><span class="slds-text-title_caps">Warning</span>
                        <p>Don’t use the Released value in Fall '20 because it can have undesirable effects.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p>Indicate that the specification is in use.</p>
                  <div id="comms_create_product_specifications_in_the_product_designer__uuid-6ad48b56-0c3e-d1fe-df72-312623a8d464_uuid-31ef007f-079d-8827-7ee6-bac4f392ff76"><a name="comms_create_product_specifications_in_the_product_designer__uuid-6ad48b56-0c3e-d1fe-df72-312623a8d464_uuid-31ef007f-079d-8827-7ee6-bac4f392ff76"><!-- --></a>
                    <div>
                      <p>Deactivating a product after it's Active and available to sales channels can have multiple impacts, such as product hierarchies, rules, and existing orders. For example, a deactivated product is removed from the Industries Cart, but the Cart price isn’t changed.</p>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Selling Start and EndDate</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Enter a date or date range when a commercial product can be ordered and sold.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Fulfillment Start Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Enter a date when a commercial product is ready to be fulfilled. By default, this date is the same as the selling date, but it can be a future date to support pre-orders.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">End of Life Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">Enter a date when a commercial product is no longer available to be fulfilled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e197 ">
                  <p style="margin-bottom:0;">Sub Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165237e203 ">
                  <p style="margin-bottom:0;">This field is customer-defined field. Use it to classify products.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Done**.

The new product specification is saved.

To modify or remove an existing product specification, click the arrow on the product row and select **Edit** or **Delete**.

You can edit the attributes of a product on the product details page. You can see additional fields like Min, Max, Min Length, and Max Length when you edit the attributes whose behaviors are set to Run-time Configurable in Vlocity Object and Object Types. These fields ensure that attribute values are within the prescribed minimum and maximum values for attributes of the currency, number, and percent data types. For attributes of the text type, these fields ensure that attribute values are within the minimum and maximum lengths. You can also delete a product if it's opened on a tab.

[Create Offerings in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5 "After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.")