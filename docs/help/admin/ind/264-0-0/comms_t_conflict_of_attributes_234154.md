---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1500b46b1ca0ae1700fef71d967eabcd442c152aab29a442f1cb2303603211ba
title: Conflict of attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_conflict_of_attributes_234154.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_conflict_of_attributes_234154.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0a37ab4401b587adb1a6c6fd88b2a17a5d4c2f9c08773218082a0573b83c977
description: If an attribute value was updated in fulfillment (for example, by an external integrator), and then the relevant order is superseded by a supplemental order, there might be a conflict between the updated value and the one in the supplemental order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Conflict of attributes

If an attribute value was updated in fulfillment (for example, by an external integrator), and then the relevant order is superseded by a supplemental order, there might be a conflict between the updated value and the one in the supplemental order.

By default, Order management uses the value that was updated during fulfillment. When this happens, the Decomposition View of the supplemental order shows an indication that the value was updated.

![An item showing an icon that indicates that an attribute has been changed during fulfillment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_attr_value_update.png)

You can override this default behavior, and set an attribute value to be overridden by a supplemental order, even if it was previously changed during fulfillment. Do so from the **Fulfillment Behavior** field on the product page. See [Allow a Supplemental Order to Override a Change to an Attribute](https://help.salesforce.com/s/articleView?id=ind.comms_t_allow_a_supplemental_order_to_override_a_change_to_an_attribute_234362.htm&release=264.0.0&type=5 "When an attribute's value is changed by a fulfillment operation (for example, by an external integrator), Order Management maintains that new attribute value, even if a later supplemental order calls for a different value. You can change that default behavior.")