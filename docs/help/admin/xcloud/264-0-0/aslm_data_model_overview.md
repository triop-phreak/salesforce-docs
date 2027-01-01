---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b665e1017f49fde3a330b5e8a88136d475c07f68720d979641c80d61eefe71b4
title: Asset Service Lifecycle Management Data Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_data_model_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08efa91c9d95609ba6cb16abf91a9fa74c8be0d2ba1bb48b6be77dfee28d6162
description: See how the objects and relationships in each Asset Service Lifecycle Management feature fit together. Use these data model diagrams to understand the standard and licensed objects that support your service processes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Asset Service Lifecycle Management Data Models

See how the objects and relationships in each Asset Service Lifecycle Management feature fit together. Use these data model diagrams to understand the standard and licensed objects that support your service processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Each diagram shows the objects that a feature uses and how they relate to one another. In the diagrams, standard Salesforce objects and other objects included in the license are distinguished by the legend shown in each image.

[Advanced Exchange](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5) | [Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5) | [Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5) | [Product Service Campaign](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5) | [Service Parts Return](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5) | [Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_data_model_overview.htm&release=264.0.0&type=5)

## Advanced Exchange Data Model

![Advanced Exchange data model diagram showing the relationships between the Shipment, Shipment Line Item, Product Request, Product Request Line Item, Return Order, Return Order Line Item, Returned Product, Asset, Work Order, Work Order Line Item, and Work Type objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_advanced_exchange_data_model.png)

## Asset Coverage View Data Model

![Asset Coverage View data model diagram showing the relationships between the Asset, Maintenance Plan, Maintenance Asset, Asset Warranty, Case, Entitlement, Work Order, Service Contract, Contract Line Item, Pricebook, Pricebook Entry, Maintenance Work Rule, and Product objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_asset_coverage_view_data_model.png)

## Inventory Search and Transfer Data Model

![Inventory Search and Transfer data model diagram showing the relationships between the Account, Associated Location, Location, Product Inventory Searchable Field, Business Brand, Product, and Product Item objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_inventory_search_and_transfer_data_model.png)

## Product Service Campaign Data Model

![Product Service Campaign Management data model diagram showing the relationships between the Product Service Campaign, Product Service Campaign Item, Product Service Campaign Definition, Product Service Campaign Group Definition, Actionable List, Actionable List Member, Product Item, Serialized Product, Vehicle, Vehicle Definition, Asset, Work Order, Work Order Line Item, Work Type, Claim, Service Appointment, and related objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_product_service_campaign_data_model.png)

## Service Parts Return Data Model

![Service Parts Return data model diagram showing the relationships between the Return Order, Return Order Line Item, Product Request, Product Request Line Item, Product, Asset, Work Type, Work Order, and Work Order Line Item objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_service_parts_return_data_model.png)

## Work Order Estimation Data Model

![Work Order Estimation data model diagram showing the relationships between the Work Type, Work Type Group, Work Type Group Member, Work Order, Work Order Line Item, Asset, Quote, Quote Line Item, Quote Action, Quote Work Source, Price Book, Price Book Entry, Order Product, and Product objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/aslm_work_order_estimation_data_model.png)