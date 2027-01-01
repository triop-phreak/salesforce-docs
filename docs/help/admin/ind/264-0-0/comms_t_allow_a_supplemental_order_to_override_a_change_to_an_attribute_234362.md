---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5a8e4fa21330ccfdea262ff8935dc7b550ad6870c89b00cc7bd4d0a9017d884
title: Allow a Supplemental Order to Override a Change to an Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_allow_a_supplemental_order_to_override_a_change_to_an_attribute_234362.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_allow_a_supplemental_order_to_override_a_change_to_an_attribute_234362.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f46dc2b7fbd424fd3b759cf7cedc49c354fd09ae15e07dc3d0127e12a50f269
description: When an attribute's value is changed by a fulfillment operation (for example, by an external integrator), Order Management maintains that new attribute value, even if a later supplemental order calls for a different value. You can change that default behavior.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Allow a Supplemental Order to Override a Change to an Attribute

When an attribute's value is changed by a fulfillment operation (for example, by an external integrator), Order Management maintains that new attribute value, even if a later supplemental order calls for a different value. You can change that default behavior.

![An item showing an icon that indicates that an attribute has been changed during fulfillment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_attr_value_update.png)

Changing this behavior means that a supplemental order will set the value for the attribute in question, even if that value was changed already during fulfillment.

To allow a supplemental order to override a change to an attribute value, follow these steps:

1. From the product page that contains the attribute in question, click inside **Fulfillment Behavior** field.
    
    ![The Product window, highlighting the Fulfillment Behavior field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_fulfillment_behavior_fld.png)
    
    .
2. In the **Fulfillment Behavior** window, enter the full name of the attribute that you want to allow supplemental orders to override, then click **OK**. To enter multiple attributes, separate their names by commas.

The item is not given the symbol that normally indicates that the attribute value cannot be changed. The attribute value will be overridden by any supplemental order, even if that value has been changed sometime in the past during fulfillment.