---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 047c96399ccd653a541773cf35a7329bb57772d1cea1a26845051f9411400775
title: ccdw_aggr_inventory_by_location_group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_inventory_by_location_group.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_inventory_by_location_group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9df85cc31724707c8cba3dfde525f9950eb4dc7dd7c6559945ed299c92c1022d
products:
  - B2C Commerce
---
# ccdw_aggr_inventory_by_location_group

This table aggregates daily inventory levels by location group.

| Column Alias           | Data Type | Key    | Description                                                                  | Index? |
| ---------------------- | --------- | ------ | ---------------------------------------------------------------------------- | ------ |
| `record_date`          | DATE      |        | Date of the inventory record.                                                | No     |
| `location_group_id`    | INTEGER   | **FK** | Foreign key to [`ccdw_dim_location_group`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location_group.md). | No     |
| `sku_id`               | INTEGER   | **FK** | Foreign key to [`ccdw_dim_product`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_product.md) for the SKU.   | No     |
| `available_to_fulfill` | INTEGER   |        | Total quantity available to fulfill orders for this location group.          | No     |
| `available_to_order`   | INTEGER   |        | Total quantity available to be ordered for this location group.              | No     |
| `reserved`             | INTEGER   |        | Total quantity reserved for this location group.                             | No     |
| `soft_reserved`        | INTEGER   |        | Total quantity soft reserved for this location group.                        | No     |
| `on_hand`              | INTEGER   |        | Total quantity on hand for this location group.                              | No     |


