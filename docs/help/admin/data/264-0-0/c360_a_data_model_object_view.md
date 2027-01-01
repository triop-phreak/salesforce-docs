---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603cacea5d09b85a7a5c854b619c796c621b62333016e5fd3f2d5d8290e15fdf
title: View Your Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_model_object_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_object_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9ba8f92f7dbe32136ad6c4925c56dabba5cf902e05495d7e877c2a792900f49
description: You can view your Data 360 data model objects in either list or graph view.
products:
  - Data 360
release: "264"
---
# View Your Data Model Objects

You can view your Data 360 data model objects in either list or graph view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

You can alternate between a list view and a graph view in the Data Model tab. The graph view shows an Entity Relationship Diagram of the mapped data model objects within Data 360 and their relationships.

![A screenshot showing the drop-down to toggle between list and graph view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_data_model_objects_view_options.png)

List view allows you to view your data model objects (DMOs) and any related details in a list. You can see object label, object API name, which data streams that object is mapped to, the type, and status all in one view. There are two list views: All and Mapped. All shows all DMOs, and Mapped shows only the DMOs that have mappings.

Graph view lets you view your data in image form to easily visualize how all data in your instance is connected. The color of each data model object node represents the category Profile, Engagement, or Other. You can click each node to view details and make edits, just like in the list view. You can drag and zoom in and out using either the canvas or mini-map. Only mapped DMOs show in this view.

![Image showing DMO relationships and cardinality as a graph view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DMO-Graph-View.png)

To view, edit, or deactivate relationships, select a DMO from either the list view or graph view. Navigate to Relationships and click **Edit** or **New**. Create relationships between objects and fields.

![Active relationships for the Account Contact data model object, all relationships are set to active](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/active_dmo_relationships.png)

#### See Also

- [_Salesforce Help_: Data Model Object Relationships](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_object_relationships.htm&release=264.0.0&type=5 "A Data 360 data model object (DMO) can have a standard or custom relationship with other DMOs. The relationship can be structured as a one-to-one or many-to-one relationship. You can view the relationships and their statuses on a DMO record’s Relationships tab.")