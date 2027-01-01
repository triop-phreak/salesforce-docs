---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d08bf1afcaabaec426aae92bc7489f80665821f541546d5207a5f631386503f4
title: Define an Object Layout with Fields and Attributes in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_define_an_object_layout_with_fields_and_attributes_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_define_an_object_layout_with_fields_and_attributes_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c836a48bd4ab410405676729f4d4dea739d6a4ec776cf512a9e0fc7f3979a4df
description: Use this procedure for new object types (not for the Product2 Object). An object type's layout has sections, which contain attributes and fields that you can sequence. You can modify inherited sections and create ones for child objects. For each section, you can define the number of columns (one or two) and the movement direction when the tab key is used (up-down or left-right).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define an Object Layout with Fields and Attributes in Product Designer

Use this procedure for new object types (not for the Product2 Object). An object type's layout has sections, which contain attributes and fields that you can sequence. You can modify inherited sections and create ones for child objects. For each section, you can define the number of columns (one or two) and the movement direction when the tab key is used (up-down or left-right).

Before You Begin

- If needed, assign attributes that you created to the Product2 object so that you can add them to the layout. See [Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.").

Changes on the Layout Management tab are automatically saved.

1. Click the Layout Management tab.
    
    The layout form opens with a panel on the right that has two tabs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356268e72">
                  <p style="margin-bottom:0;">Tab</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356268e78">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e72 ">
                  <p style="margin-bottom:0;">Attributes</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e78 ">
                  <p>A list of all attributes and their associated Attribute Codes assigned to Product2 Object.</p>
                  <p style="margin-bottom:0;">If a data element, such as an SKU number, is intended to be common to all products across your product catalog, create a field on your product object instead. Typically, adding new fields requires Salesforce system admin privileges.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e72 ">
                  <p style="margin-bottom:0;">Fields</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e78 ">
                  <p>A list of all fields and their associated Field API name for Product2 Object.</p>
                  <p style="margin-bottom:0;">If the data element is intended to be specific to a product, or class of products, create an attribute, such as download speed, instead. At runtime, attributes are visible to customers in Industries Cart and can be used to filter the catalog and provide configuration capabilities. Adding attributes requires access to the Product Console.</p>
                </td>

              </tr>
            </tbody>
          </table>
2. Drag and drop fields or attributes onto the General Properties section in the appropriate locations.
    
    The attribute or field that you drop is added to the layout. Child objects also have the sections with the added attributes or fields.
3. To change a section, click the section heading, such as General Properties.
    
    ![General Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_type_section_head.png)
4. From the Edit Section panel, modify the section and click **Done**:
    1. Search for the section name.
    2. Set the Layout Type to use one or two columns on the Details tab of a product specification or offering.
    3. Set the tab key order. When the user uses the Tab key in the Details form, the tab order is either left to right or top to bottom.
5. To edit a field or attribute, click in the section.
6. From the Edit Attribute panel, modify the attribute characteristics, and click **Done**.
    
    The available characteristics depend on the type of attribute, such as:
    
    - Required
    - Help text
        
        The text appears at runtime in the Industries Cart if users hover over the information icon.
        
        - Data type and value.
            
            You can see these fields in the DATA INFORMATION section when Run-time Configurable is enabled for an attribute.
            
            <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                      <col style="width:33.33333333333333%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356268e249">Data Type</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356268e252">Additional Fields</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d356268e255">Usage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Data Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d356268e249 ">Currency, Number, Percent</td>

                        <td data-label="Additional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e252 ">Min</td>

                        <td data-label="Usage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d356268e255 ">For attributes that are numeric—currency, percent, and number—the Min and Max fields control the numeric value.</td>

                      </tr>
                      <tr class="">
                        <td data-label="Additional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e252 ">Max</td>

                      </tr>
                      <tr class="">
                        <td data-label="Data Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d356268e249 ">Text</td>

                        <td data-label="Additional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e252 ">Min Length</td>

                        <td data-label="Usage" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d356268e255 ">For attributes that require text, the Min Length and Max Length fields control the number of characters that can be entered.</td>

                      </tr>
                      <tr class="">
                        <td data-label="Additional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d356268e252 ">Max Length</td>

                      </tr>
                    </tbody>
                  </table>
    - For attributes with picklists, set Excluded Value(s) so that products of this object type don’t show the excluded values.
    - For attributes with picklists, ensure that the Value Data Type is set to Picklist and the appropriate picklist is linked.
    - Behaviors (which define the runtime behaviors in CPQ)
        
        Select **Run-time Configurable** to configure the run time values of an attribute. This field is enabled if the attribute was marked configurable during attribute creation.
7. To add more sections, click **Add Section**.
    
    - You can clone the Object layout or the Parent Object Type layout if a parent object type is present.
    - To change the sequence of elements in the layout, drag them into the desired locations.
    - Use the delete icons to delete sections and elements.
    - When you define a new product, the New Product page appears at run time and contains the layout that you defined for the product object type at design time. The layout also appears on the Details tab for the product.

[Apply Attributes to an Object in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_apply_attributes_to_an_object_in_product_designer.htm&release=264.0.0&type=5 "When you create an attribute, you can specify the objects to which the attribute applies. Use this procedure if you created an object after you defined an attribute or if you didn't assign objects when you created the attribute.")