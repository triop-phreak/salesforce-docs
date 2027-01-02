---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8cd34b6b490fdc07c44aecc4fb45d43af42fd6ae8e0b9e6f273b80b2cab8fa1
title: ccdw_aggr_product_recommendation_recommender
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_product_recommendation_recommender.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_product_recommendation_recommender.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a26c60b3385f59058753b73a61a336514f2ffc5bed19eaa6d8ebf4aa2dbe82
products:
  - B2C Commerce
---
# ccdw_aggr_product_recommendation_recommender

This table aggregates product recommendation performance broken down by individual recommender.

| Column Alias             | Data Type | Key    | Description                                                           | Index? |
| ------------------------ | --------- | ------ | --------------------------------------------------------------------- | ------ |
| `recommendation_date`    | DATE      |        | Date of the recommendation event.                                     | No     |
| `site_id`                | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).              | No     |
| `recommender_name`       | VARCHAR   |        | Name of the specific recommender.                                     | No     |
| `num_recommender_views`  | INTEGER   |        | Total number of times this recommender was viewed.                    | No     |
| `num_product_views`      | INTEGER   |        | Total number of product views from this recommender.                  | No     |
| `num_clicks`             | INTEGER   |        | Total number of clicks on recommended products from this recommender. | No     |
| `num_cart_adds`          | INTEGER   |        | Total number of products added to cart from this recommender.         | No     |
| `num_products_purchased` | INTEGER   |        | Total number of products purchased from this recommender.             | No     |
| `num_orders`             | INTEGER   |        | Total number of orders resulting from this recommender.               | No     |
| `std_attributed_revenue` | NUMERIC   |        | Total attributed revenue in standard currency from this recommender.  | No     |


