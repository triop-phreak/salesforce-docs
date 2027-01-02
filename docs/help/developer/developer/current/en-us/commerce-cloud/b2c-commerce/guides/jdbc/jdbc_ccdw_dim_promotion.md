---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46edc4ba239af226965e48a6044709d8f214822ecccf63744428200cb561380a
title: ccdw_dim_promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_promotion.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37538349c36aa43061961d4fed121e96882325daa056d031ba7e4396bd131710
products:
  - B2C Commerce
---
# ccdw_dim_promotion

This table describes various promotions.

| Column Alias        | Data Type | Key    | Description                                                                                                       | Index? |
| ------------------- | --------- | ------ | ----------------------------------------------------------------------------------------------------------------- | ------ |
| `promotion_id (PK)` | INTEGER   | **PK** | Unique identifier for a promotion.                                                                                | Yes    |
| `npromotion_id`     | VARCHAR   |        | Natural key of the promotion, representing the ID of the promotion in the source system.                          | Yes    |
| `display_name`      | VARCHAR   |        | User-friendly display name for the promotion.                                                                     | No     |
| `promotion_class`   | VARCHAR   |        | Type or class of the promotion (for example, shipping, order, product).                                           | No     |
| `is_continuous`     | BOOLEAN   |        | Boolean indicating if the promotion is continuous.                                                                | No     |
| `valid_from`        | TIMESTAMP |        | Start date and time when the promotion is valid. Populated for promotions created or updated after February 2025. | No     |
| `valid_to`          | TIMESTAMP |        | End date and time when the promotion is valid. Populated for promotions created or updated after February 2025.   | No     |


