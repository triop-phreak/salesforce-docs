---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2ffe3f5e4d7291dacb52bd57a8ab266226fbc101aca7344b436c45ee8548d2d
title: ccdw_fact_inventory_record_snapshot_hourly
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_fact_inventory_record_snapshot_hourly.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_fact_inventory_record_snapshot_hourly.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25fe98c3b170575eafdf17f8c5df0828ddbc64e27b8297b86600ec1fdc7f4d91
products:
  - B2C Commerce
---
# ccdw_fact_inventory_record_snapshot_hourly

This table captures hourly snapshots of inventory levels. It contains similar fields to the daily snapshot but at a finer granularity. This table currently only represents data sourced from OCI.

| Column Alias                 | Data Type | Key    | Description                                                                      | Index? |
| ---------------------------- | --------- | ------ | -------------------------------------------------------------------------------- | ------ |
| `inventory_record_id (PK)`   | BIGINT    | **PK** | Unique identifier for an inventory record snapshot.                              | Yes    |
| `utc_record_timestamp`       | TIMESTAMP |        | UTC timestamp of the inventory record snapshot.                                  | Yes    |
| `utc_record_day_id`          | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_date`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_date.md) for the UTC record day.  | Yes    |
| `utc_record_time_id`         | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_time`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_time.md) for the UTC record time. | Yes    |
| `utc_update_timestamp`       | TIMESTAMP |        | Last modified UTC timestamp of this record.                                      | Yes    |
| `location_id`                | INTEGER   | **FK** | Foreign key to [`ccdw_dim_location`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location.md).                 | Yes    |
| `location_group_id`          | INTEGER   | **FK** | Foreign key to [`ccdw_dim_location_group`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location_group.md).     | Yes    |
| `sku_id`                     | INTEGER   | **FK** | Foreign key to [`ccdw_dim_product`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_product.md) for the SKU.       | Yes    |
| `available_to_fulfill_alloc` | INTEGER   |        | Allocated quantity available to fulfill orders.                                  | No     |
| `available_to_order_alloc`   | INTEGER   |        | Allocated quantity available to be ordered.                                      | No     |
| `on_hand_alloc`              | INTEGER   |        | Allocated quantity currently on hand.                                            | No     |
| `reserved_alloc`             | INTEGER   |        | Allocated quantity that is reserved.                                             | No     |
| `soft_reserved_alloc`        | INTEGER   |        | Allocated quantity that is soft reserved.                                        | No     |
| `safety_stock_count_alloc`   | INTEGER   |        | Allocated quantity for safety stock.                                             | No     |
| `available_to_fulfill`       | INTEGER   |        | Total quantity available to fulfill orders.                                      | No     |
| `available_to_order`         | INTEGER   |        | Total quantity available to be ordered.                                          | No     |
| `on_hand`                    | INTEGER   |        | Total quantity currently on hand.                                                | No     |
| `reserved`                   | INTEGER   |        | Total quantity that is reserved.                                                 | No     |
| `soft_reserved`              | INTEGER   |        | Total quantity that is soft reserved.                                            | No     |
| `safety_stock_count`         | INTEGER   |        | Total quantity for safety stock.                                                 | No     |
| `total_futures_quantity`     | INTEGER   |        | Total quantity of future inventory.                                              | No     |


