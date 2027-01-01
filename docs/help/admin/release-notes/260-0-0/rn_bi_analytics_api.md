---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd9157624c9d706e6d494cf9be0b2228fbebfc8977e8cc70023c24b33452b99f
title: CRM Analytics REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_bi_analytics_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df29cfd04ea33d807a55b4e60deb64a110c365405587a1e4a8d57dfc7423efa6
description: Set conditions and options in connector properties, configure table repeat grouping row values and persist action menus on dashboard widgets.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# CRM Analytics REST API

Set conditions and options in connector properties, configure table repeat grouping row values and persist action menus on dashboard widgets.

- **[New and Changed CRM Analytics REST API Resources](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=260&type=5)**  
    These resources are new or have changes.
- **[Changed CRM Analytics REST API Request Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=260&type=5)**  
    These request bodies have changes.
- **[Changed CRM Analytics REST API Response Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_api.htm&release=260&type=5)**  
    These response bodies have changes.

## New and Changed CRM Analytics REST API Resources

These resources are new or have changes.

Use the new property conditions and options in data connections

Make a GET request to the `/wave/dataConnectors` resource.

Response body includes the new Property Condition and Property Option representations.

Use the new update data cloud node in recipes

Make a GET request to the `/wave/recipes/${id}` resource.

Response body includes the new Update Data Cloud Node and Update Data Cloud Parameters representations.

## Changed CRM Analytics REST API Request Bodies

These request bodies have changes.

Number Widget Input Parameters

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Output Data Cloud Parameters

The request body has this new property.

- `eventTimeField`—The event time field.

Pill Box Widget Input Parameters

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Repeater Widget Input Parameters

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Selector Widget Input Parameters

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Table Widget Parameters Input

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).
- `repeatGroupingRowValues`—The repeat row values in a table.

Text Widget Input Parameters

The request body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

## Changed CRM Analytics REST API Response Bodies

These response bodies have changes.

Connection Property

The response body has these new properties.

- `conditions`—The conditions for the property.
- `options`—The options for the property.

Number Widget Parameters

The response body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Output Data Cloud Parameters

The response body has this new property.

- `eventTimeField`—The event time field.

Pill Box Widget Parameters

The response body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Repeater Widget Parameters

The response body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Selector Widget Parameters

The response body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Table Widget Parameters

The response body has these new properties.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).
- `repeatGroupingRowValues`—The repeat row values in a table.

Text Widget Parameters

The response body has this new property.

- `persistActionMenu`—Indicates whether to persist the widget actions menu (`true`) or not (`false`).

Wave Features

The response body has this new property.

- `canUpdateDataCloudObject`—Indicates whether update Data Cloud object is enabled for the org (`true`) or not (`false`).