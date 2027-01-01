---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90946ed02f46802401deecba94caf6e89755de349517f69ff4f3919e665fed1d
title: Configure Attribute Rules for Offerings in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_attribute_rules_for_offerings_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_attribute_rules_for_offerings_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c02e0c1ed8ee21f076f76f73ad2b4a53ca75a6f7ad027887a62c07a82ed2c21
description: If you create a new simple product offering from a simple product specification using Offer Specification Realization, only attribute assignments are available for the simple product offering from the product specification. The attribute rules, prices, and costs of the product specification are not available to the simple product offering. If you create a simple offer realizing a composite product specification, the attribute rules, prices, and costs on the child product specification are honored at runtime. Upon adding the simple offer to the cart, each child product specification manifests as a separate line item and all the rules, pricing and cost defined on the child product specification are executed/applied.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Attribute Rules for Offerings in the Product Designer

If you create a new simple product offering from a simple product specification using Offer Specification Realization, only attribute assignments are available for the simple product offering from the product specification. The attribute rules, prices, and costs of the product specification are not available to the simple product offering. If you create a simple offer realizing a composite product specification, the attribute rules, prices, and costs on the child product specification are honored at runtime. Upon adding the simple offer to the cart, each child product specification manifests as a separate line item and all the rules, pricing and cost defined on the child product specification are executed/applied.

Before You Begin

- [Create attributes](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.").
- [Add required attributes to the layout of the object that the offering is based on](https://help.salesforce.com/s/articleView?id=ind.comms_create_object_types_in_the_product_designer.htm&release=264.0.0&type=5 "An object type that you create serves as a template that stores the configuration of attributes, fields, and layouts. Object subtypes (or child object types) or associated products inherit the configuration of the base object's layout, fields, and attributes. You can modify this configuration for each object type. But you must modify it before you create object subtypes so that they inherit the newly modified configuration.").
- [Create an offering](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5 "After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.").

You must explicitly define all required behavior. After an action is applied, only another configuration can change it. For example, you can define a product configuration where changing the color attribute affects the memory attribute choices.

Each configuration requires two sections—the CONDITIONS section and the ACTIONS section.

- Use the CONDITIONS section to create the conditions that trigger the configuration.
- Use the ACTIONS section to define the actions.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example:

For the Apple Watch Series 5, Monique needs to remove silver as a color option if the watch is 44mm. For the configuration rule, she defines a condition based on the Watch Size attribute that has a value of 44mm. If that condition is true, she creates an action for the Color attribute that excludes the silver option.

She creates the following attribute rule for the configuration.

This topic contains a table/image inside context. Should it be in prerequisite?

![An attribute rule example for the Apple Watch Series 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_attr_rules_upc.png)

The configuration setup is similar to setting up rules, which include, from left to right:

- index number (for each condition)
- attribute
- operator
- value

In the example above, 0 is the index number, watch size is the attribute, the equal sign (=) is the operator, and 44mm is the value.

1. From the Vlocity Product Designer, click the action button, and select **Products**.
2. From the Products list, click an offering or product specification.
    
    The product opens in a new tab.
3. In the Attribute Rules tab, enter a name for the rule in the **Configuration Name** field.
4. In the Conditions section, click New Condition and define a condition.
5. To add more conditions, repeat step 4.
    
    All of the defined conditions in a configuration rule must be true so that the action occurs.
6. If an action should occur when any one of several conditions is met, enter the appropriate expression in the Formula Expression box.
    
    By default, all conditions must be true for the action to occur unless you specify a formula expression. You can specify that only one of the conditions must be true.
    
    A formula expression defines how multiple conditions are joined. Use the AND or OR operator with the index numbers of the conditions. For example, if you've created two conditions, the action can occur if only one condition is true with the following formula:
    
    `{index 0} OR {index 1}`.
    
    To group conditions, use round brackets () and wrap each condition in curly brackets {}. For example, if you have three conditions, either the first and second conditions must be true, or the third condition must be true, as shown below:
    
    `({index 0} AND {index 1}) OR {index 2}`
7. From the New Attribute list, select an attribute to modify.
8. Select an action.
    
    - **Constrain** includes or excludes specific picklist choices. It is only applicable for attributes in picklists.
    - **Assign** defines a value to an attribute. For example, the Color attribute is assigned a value of White.
    - **Disable** makes an attribute that is visible but cannot be modified.
    - **Require** indicates that an attribute must be defined, such as the size of a smart watch.
    - **Hide** any attribute in the user interface. The attribute definition is in the JSON but is hidden from the user.
9. To add more actions for the selected attribute, click **New Action** and repeat step 8.
10. To modify other attributes for the same conditions, click **New Attribute** and repeat steps 7 through 9.
11. To create another rule with new conditions and actions, click **New Configuration Rule**, and repeat steps 3 through 10.
12. When you are finished, click **Save Configuration Rules**.

See Also:

- [Create Product Bundles in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_view_status_notifications_for_in_flight_orders.htm&language=en_US)
- [Add Attachments in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_add_attachments_in_the_product_designer.htm&language=en_US)
- [Plan your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_overview_of_product_creation_in_product_designer.htm&language=en_US)