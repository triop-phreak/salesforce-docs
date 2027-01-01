---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73f87415d7471cda801bb80992d90f18be3104a67f9305c7232e14ac2d2d6e61
title: Shipment Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_shipment_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_shipment_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a695626b0dc64ec749b768634465216114c0df6a19cb8c5ec36effc49f96f9c
description: The Shipment Item object represents a product included in a shipment. It’s associated with one fulfillment order product.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Shipment Item Fields

The Shipment Item object represents a product included in a shipment. It’s associated with one fulfillment order product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Shipment Item object.

 
| Field Label | Description |
| --- | --- |
| Created By | The user who created the shipment item record. |
| Created Date | The date that the shipment item record was created. |
| Description | The description of the shipment item. |
| Expected Delivery Date | The expected delivery date for the shipment that contains the shipment item. |
| Fulfillment Order Product | The fulfillment order product associated with the shipment item. |
| Last Modified By | The user who last changed the shipment item record. |
| Last Modified Date | The date that the shipment item record was last changed. |
| Order Product Summary | The order product summary associated with shipment item. |
| Product | The product represented by the shipment item. |
| Quantity | The quantity of products represented by the shipment item. |
| Return Order Line Item | For a return shipment item, the associated return order item. |
| Shipment | The shipment that contains the shipment item. |
| Shipment Item Number | The unique identification number for the shipment item. |
| Tracking Number | The tracking number for the shipment that contains the shipment item. |
| Tracking URL | The tracking URL for the shipment that contains the shipment item. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")