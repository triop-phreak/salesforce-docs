---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7d9520158cbcff5961fc10b41418cb543e582fa76b133bbfa2323518b9dd69
title: Location Group Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_location_group_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_location_group_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72eecc2f926af306bac2ab943679be7fed3d46b85c1abeec9fa4c37a68df3b51
description: The Location Group object represents a group of inventory locations. You can define location groups according to the logic of your business needs. For example, a location group can represent the warehouses in a geographic region, or it can include the fulfillment centers associated with a particular online storefront.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Location Group Fields

The Location Group object represents a group of inventory locations. You can define location groups according to the logic of your business needs. For example, a location group can represent the warehouses in a geographic region, or it can include the fulfillment centers associated with a particular online storefront.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Location Group object.

 
| Field Label | Description |
| --- | --- |
| Created By | The user who created the location group record. |
| Created Date | The date when the location group record was created. |
| Description | The description of the location group. |
| Enabled | Indicates whether the location group is available to fulfill orders. This option is selected by default. |
| External Reference | The ID of the location group. When Omnichannel Inventory is integrated with B2C Commerce, this value associates the location group with an inventory list in B2C Commerce. This value must match the inventory list ID in B2C Commerce. |
| Last Modified By | The user who last changed the location group record. |
| Last Modified Date | The date when the location group record was last changed. |
| Location Group | The name of the location group. |
| Location Group Number | The name of the location group. |
| Owner Name | The owner of the location group. |
| Sync with OCI | Indicates whether to synchronize location group data with the Omnichannel Inventory service. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")