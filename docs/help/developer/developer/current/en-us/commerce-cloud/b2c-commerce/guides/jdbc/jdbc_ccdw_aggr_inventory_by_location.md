---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11365c4ec2a0025a5efb4aff4c29755f5e91a6c513ac89335b540fd58486312b
title: ccdw_aggr_inventory_by_location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_inventory_by_location.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_inventory_by_location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a33102f836b0c2f9256f8ba0cf380b6a4c2b051821aef90a3f9bc66d692445e
products:
  - B2C Commerce
---
# ccdw_aggr_inventory_by_location

This table aggregates daily inventory levels by individual location.

| Column Alias           | Data Type | Key    | Description                                                                | Index? |
| ---------------------- | --------- | ------ | -------------------------------------------------------------------------- | ------ |
| `record_date`          | DATE      |        | Date of the inventory record.                                              | No     |
| `location_id`          | INTEGER   | **FK** | Foreign key to [`ccdw_dim_location`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location.md).           | No     |
| `sku_id`               | INTEGER   | **FK** | Foreign key to [`ccdw_dim_product`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_product.md) for the SKU. | No     |
| `available_to_fulfill` | INTEGER   |        | Total quantity available to fulfill orders at this location.               | No     |
| `available_to_order`   | INTEGER   |        | Total quantity available to be ordered at this location.                   | No     |
| `reserved`             | INTEGER   |        | Total quantity reserved at this location.                                  | No     |
| `soft_reserved`        | INTEGER   |        | Total quantity soft reserved at this location.                             | No     |
| `on_hand`              | INTEGER   |        | Total quantity on hand at this location.                                   | No     |


