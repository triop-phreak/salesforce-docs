---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606842ad36c3d2fa8072217d6a3a116ad0f15a6bed784ceb70cf98869960f878
title: Location Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_location_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_location_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11f141a7c2202ea09c465de374f162c955ec7c20cc14d74ff9e48c04e7027ccd
description: The Location object represents a location that fulfills orders, such as a warehouse or retail store.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Location Fields

The Location object represents a location that fulfills orders, such as a warehouse or retail store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Location object.

 
| Field Label | Description |
| --- | --- |
| Created By | The user who created the location record. |
| Created Date | The date when the location record was created. |
| Description | The description of the location. |
| Driving Directions | The driving directions to the location. |
| External Reference | The ID of the location. |
| Last Modified By | The user who last changed the location record. |
| Last Modified Date | The date when the location record was last changed. |
| Location | The name of the location. |
| Location Name | The name of the location. |
| Location Type | The location type, for example, store or warehouse. |
| Owner | The owner of the location. |
| Parent Location | The name of the location’s parent location, if any. |
| Sync with OCI | Indicates whether to synchronize location data with the Omnichannel Inventory service. |
| Time Zone | The location’s time zone. |
| Visitor Address | The physical address of the location. Order Management uses this address for proximity-based routing. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")