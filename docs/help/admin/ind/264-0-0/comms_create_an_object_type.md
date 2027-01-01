---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1f2852974672ecf58ca23bcb03b7b46fea7173bb5da35ec4e783a5ff5d4595
title: Create an Object Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_object_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_object_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dea20d2ee48cfdc312fc9e6e817e0b34f183726c12e5847bdda712c0403f033d
description: An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Object Type

An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

- In the **Edit Attribute** section, you can leave any value blank, regardless of whether the attribute is marked as required. While the system permits blank required attributes during design time, you should always assign default values. This prevents validation errors and transaction failures during runtime.

Before You Begin

- Review the [guidelines for creating object types](https://help.salesforce.com/s/articleView?id=ind.comms_object_types_and_guidelines.htm&release=264.0.0&type=5 "An object type is a reusable entity that defines properties, such as fields and attributes, and layouts for all product instances. Object types are like Salesforce record-types but with enhanced capabilities. You can use object types to group products with similar characteristics and ensure consistent behavior and application of rules.").
- If using the Offer Specification Realization functionality, review [Product and Offer Specification in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_offer_specification_in_epc.htm&release=264.0.0&type=5 "With the Summer '21 release, product specifications and offerings are separate, but offers can inherit characteristics from product specifications. You can manage and configure an offer independently of a product specification. The offer specifications feature is available only with Product Designer in Communications Cloud.") .
- Create the attributes that the new object type uses. See [Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.").

1. From the Vlocity Product Designer app, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Vlocity Objects and Object Types**.
    
    The Vlocity Objects and Object Types page opens.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    We recommend that you make **Product2 Object** the default view. After you select **Product2 Object**, click the pin icon to make it the default view.
    
    ![Product Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_type_list_prod2_upc.png)
2. Click **Product2 Object**.
    
    The page for Product2 Object opens.
    
    - The left side of the page shows the hierarchy of all the object types that are linked to the Product2 Object.
    - You can select an object type and click the Details tab to view the general properties and effectivity dates for that object. From the Details tab, you can change settings for an object type, unless other objects link to it.
3. Click **New Object Type**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    You can also create a duplicate of an existing object and modify its settings. Click the **Clone** ![Clone Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_clone_icon_upc.png) icon for a specific object type.
    
    ![New Object Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_new_obj_type_button_product2.png)
4. In the object type form, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74067e205">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74067e211">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p style="margin-bottom:0;">Enter the name of the object type.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p style="margin-bottom:0;">Parent Object Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p>Specify a parent object type when the new object type must inherit common properties. For example, the Smart Phone object has the Color and Storage attributes. The Samsung Phone object must share those attributes. To inherit those attributes, its parent object type is Smart Phone. </p>
                  <p>If you’re creating an object subtype, select the parent object type.</p>
                  <ul>
                    <li>
                      <p>Click the <strong class="uicontrol">Search</strong> button.</p>
                    </li>

                    <li>
                      <p>In the Lookup Search dialog box, enter the name of the parent object, and click <strong class="uicontrol">Search</strong>.</p>
                    </li>

                    <li>
                      <p>From the search results, click <strong class="uicontrol">Select</strong> for a parent object.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p style="margin-bottom:0;">Version Label</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p>This field is reserved for Versioning functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&amp;release=264.0.0&amp;type=5" title="A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.">Product Versioning Start and End Dates</a>.</p>
                  <p style="margin-bottom:0;">Enter a value to indicate a new version, such as v2.0.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p style="margin-bottom:0;">Lifecycle Status</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p>This field is reserved for Versioning functionality. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&amp;release=264.0.0&amp;type=5" title="A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.">Product Versioning Start and End Dates</a>.</p>
                  <p>Set and track the lifecycle status of the specification. You can only set this field if Specification Type is set to Product or Offer.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png" alt="Warning"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="comms_create_an_object_type__note_a51c3b7e71e22489cdedf94ed987a195"><a name="comms_create_an_object_type__note_a51c3b7e71e22489cdedf94ed987a195"><!-- --></a><span class="slds-text-title_caps">Warning</span>
                        <p>Don’t use the Released value in Fall '20 because it can have undesirable effects.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p style="margin-bottom:0;">Indicate that the object type is in use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e205 ">
                  <p>Effective From</p>
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74067e211 ">
                  <p style="margin-bottom:0;">Enter a date or date range when the object type is available to use.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Done**.
    
    The new object type is saved, and the Layout Management tab is available.