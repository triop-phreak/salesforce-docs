---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1deee830727d0af581529165800bc51a46418b140caf7710412285881a27bc57
title: ccdw_aggr_impression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_impression.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_impression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b043c57ae964fa88e6a20949c38e7db52ed60c290d75368ed6b1cee1e2e4a37d
products:
  - B2C Commerce
---
# ccdw_aggr_impression

This table aggregates product impression and click metrics.

| Column Alias        | Data Type | Key    | Description                                                                    | Index? |
| ------------------- | --------- | ------ | ------------------------------------------------------------------------------ | ------ |
| `impression_date`   | DATE      |        | Date of the impression activity.                                               | No     |
| `product_id`        | INTEGER   | **FK** | Foreign key to [`ccdw_dim_product`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_product.md) for the product. | No     |
| `nproduct_id`       | VARCHAR   |        | Natural key of the product in the source system.                               | No     |
| `impression_type`   | VARCHAR   |        | Type of product impression.                                                    | No     |
| `site_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                       | No     |
| `registered`        | BOOLEAN   |        | Boolean indicating if the user was registered.                                 | No     |
| `device_class_code` | VARCHAR   | **FK** | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md).   | No     |
| `locale_code`       | VARCHAR   | **FK** | Locale code from [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).                 | No     |
| `num_impressions`   | INTEGER   |        | Total number of product impressions.                                           | No     |
| `num_clicks`        | INTEGER   |        | Total number of clicks on this product.                                        | No     |


