---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eee11f282d8fa0dcdc637786557b8be04f11336035e0aa201d693b718573bdd0
title: Picklists and Attributes in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_attributes_and_overrides_for_products_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_attributes_and_overrides_for_products_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7008dbb17c8be203ad2941416bc7cba54b28e6a15d207505f4a0fe6ffbbb3752
description: Products may or may not have attributes. A product that does not have attributes comes only in one form, and customers do not make any decisions about the features of the product, such as a headset or a computer cord that come in one color.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Picklists and Attributes in EPC

Products may or may not have attributes. A product that does not have attributes comes only in one form, and customers do not make any decisions about the features of the product, such as a headset or a computer cord that come in one color.

If a customer can choose from a selection of product features, you must define these features as attributes before creating an object type. Also, if an attribute includes multiple values that a customer can choose from, you must define picklists before defining the attribute.

Product attributes provide a powerful and flexible way to extend product entities. Product attributes are stored in an aggregate JSON blob on the Product object. They are used extensively throughout Industries CPQ and Order Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note While creating picklist values in Product Designer, don't use commas. They are not allowed in the app, and can cause problems with product configurations.

## Uses of Attributes

In Industries CPQ, you can use product attributes to filter products at runtime, displaying the best-fit products to customers. You can use them to configure product specifications, allowing users to specify product colors, sizes, and other options. You can also use attributes to change product pricing using attribute-based pricing rules.

Finally, in Order Management, you can use attributes to map commercial products, or the products that customers see, with technical products that communicate with backend systems to fulfill the products that are purchased.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

![An example of a SmartWatch object with several attributes. This example is described in the following paragraphs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_obj_type_attrib_example.png)

In the above diagram, the object is a smartwatch with various attributes, shown on the right. The provisioning process requires the definition of the attributes, such as size and data capacity to cater to customer preference.

When a customer orders an offering based on the smartwatch object, such as an Apple Watch Series 5, you can think of it as a collection of statements that describe what they are ordering.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="SmartWatch product attributes">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e78">
                    <p style="margin-bottom:0;">Attribute</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e84">
                    <p style="margin-bottom:0;">Value</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Brand</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">Apple</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Band type</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">sport band</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Band color</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">gray</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Capacity</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">8 GB</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Product width</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">38mm</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Operating system</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">watchOS 4</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">Feature</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">GPS</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e78 ">
                    <p style="margin-bottom:0;">International Mobile Equipment Identity (IMEI) number</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e84 ">
                    <p style="margin-bottom:0;">assigned during provisioning</p>
                  </td>

                </tr>
              </tbody>
            </table>

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

When a customer orders an offering derived from the Base Commodity object, such as a Unit Rate for electricity, you can think of it as a collection of statements that describe what they are ordering.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Unit Rate product attributes">
              <colgroup>
                <col>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e238">
                    <p style="margin-bottom:0;">Attribute</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e244">
                    <p style="margin-bottom:0;">Value</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e250">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e238 ">
                    <p style="margin-bottom:0;">Usage Price</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e244 ">
                    <p style="margin-bottom:0;">0.13673</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e250 ">
                    <p style="margin-bottom:0;">Price per unit of energy consumed</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e238 ">
                    <p style="margin-bottom:0;">Usage Attribute</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e244 ">
                    <p style="margin-bottom:0;">5463</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e250 ">
                    <p style="margin-bottom:0;">Estimated usage, such as average kWh/month</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e238 ">
                    <p style="margin-bottom:0;">Usage Price Total</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e244 ">
                    <p style="margin-bottom:0;">746.96</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e250 ">
                    <p style="margin-bottom:0;">Usage Price multiplied by Usage Attribute</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e238 ">
                    <p style="margin-bottom:0;">Usage Margin</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e244 ">
                    <p style="margin-bottom:0;">5.18 %</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e250 ">
                    <p style="margin-bottom:0;">Percentage of Usage Price that is the profit margin</p>
                  </td>

                </tr>
              </tbody>
            </table>

You do not want to redefine all of these statements each time a customer orders a product. Instead, you want to reuse attributes and the definition of a product. Some of these attributes are set during design-time, some at runtime, and others during order decomposition (provisioning).

With Salesforce Industries EPC, you create attributes once and assign them to an object type for the product. For example, Google and Apple smartwatches could both have the object type SmartWatch, each with a different set of attributes. Having this structure in place helps the CSR support customers by giving them the correct product details and place consistent orders.

## Overrides

Although you cannot delete any inherited attributes or fields, you can override them at the product level. In the SmartWatch example, you could override the color picklist inherited from the SmartWatch object type to include colors that are specific to the Series 3 Apple Watch. In the Unit Rate example, you could set the Usage Attribute to a typical residential consumption value and then override it with a more fine-tuned estimate.

You can also add additional attributes directly to the offering level.

## Attributes vs Fields

- _Attributes_: A list of all attributes and their associated Attribute Codes assigned to the Product2 Object.
    
    If a data element, such as a SKU number, is intended to be common to all products across your product catalog, then you should create a new field on your product object. Typically, adding new fields requires Salesforce system admin privileges.
- _Fields_: A list of all fields and their associated Field API name for the Product2 Object.
    
    If the data element is intended to be specific to a product, or class of products, then you should create an attribute, such as download speed. At runtime, attributes are visible to customers in Industries Cart and can be used to filter the catalog and provide configuration capabilities. Adding attributes requires access to the Product Console.

The fundamental differences between fields and attributes are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e412">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e414">
              <p style="margin-bottom:0;">Fields</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185272e420">
              <p style="margin-bottom:0;">Attributes</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">Where the value is created?</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p>Created in Salesforce Setup on a Salesforce object.</p>
              <p style="margin-bottom:0;">Field example: Orderable.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p>In attribute/category interface.</p>
              <p style="margin-bottom:0;">Attribute example: Color.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">Where the value is stored (including metadata, such as default value, picklist, etc.)?</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p style="margin-bottom:0;">Each field value is stored in a separate Salesforce field. Related metadata is stored separately in Salesforce. For example, if you create 15 fields, there will be 15 field records in Salesforce and each record will store its value.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p style="margin-bottom:0;">Each attribute value and its’ metadata (including picklists, default value, etc.) is stored in a JSON blob (i.e. in a FIELD in JSON). For example, if you create 15 attributes, all 15 attributes and all their metadata will be stored in one JSON blob which is stored in one Salesforce field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">Who can create?</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p style="margin-bottom:0;">Requires Salesforce System Administrator privileges.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p style="margin-bottom:0;">A Product Manager with sufficient privileges.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">Is searchable at runtime?</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p style="margin-bottom:0;">Each field is stored in a separate Salesforce database field and is easily searchable.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p style="margin-bottom:0;">Since all attribute data is stored in one JSON blob, expect performance implications when using search.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">When to use at design-time to define Product2 properties</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p style="margin-bottom:0;">Use for commonly used properties that are searchable and runtime (order time) configurable.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p style="margin-bottom:0;">Use for properties that are sparely used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e412 ">
              <p style="margin-bottom:0;">When to use at runtime to define asset properties</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e414 ">
              <p style="margin-bottom:0;">Do not use.</p>
            </td>

            <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d185272e420 ">
              <p style="margin-bottom:0;">Use attributes only. For example, IMEI number, VIN #, etc.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create Picklists and Picklist Items in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_picklists_and_picklist_items_in_the_product_designer.htm&release=264.0.0&type=5)**  
    A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.
- **[Create Attribute Categories in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_categories_in_the_product_designer.htm&release=264.0.0&type=5)**  
    Use attribute categories to group product attributes. They also appear as headings at runtime in Industries Cart’s Filter and Configuration windows.
- **[Define Attributes in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5)**  
    A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.
- **[Create Attribute Bindings for Usage Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_bindings_for_usage_pricing.htm&release=264.0.0&type=5)**  
    In a unit rate cost component, the Usage Price Total field value is the Usage Price field value multiplied by the Usage Quantity field value. Making an attribute editable in Industries Cart is much easier than making a field editable. Therefore, to set the Usage Quantity value from within Industries Cart, creating an attribute binding is strongly recommended.
- **[Encrypted and Not Assetizable Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_encrypted_and_not_assetizable_attributes.htm&release=264.0.0&type=5)**  
    In the Product Designer, you can flag attributes for technical products as not assetizable and encrypted. After these attribute metadata flags have been set on an object type and inherited by a product, you must create decomposition rules to map the attributes to the downstream fulfillment requests, which are the basis for the technical inventory.
- **[Attribute and Picklist Overrides for the Object Type and at the Product Level](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_and_picklist_overrides_for_the_object_type_and_at_the_product_level.htm&release=264.0.0&type=5)**  
    An attribute can be associated with a picklist that has possible values for the attribute. You can set the default value of an attribute. When you associate the attribute with an object type, child object types and products inherit the attribute but can override it.