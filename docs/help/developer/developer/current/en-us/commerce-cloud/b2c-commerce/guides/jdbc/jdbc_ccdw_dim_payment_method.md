---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 753aab4749c9b8ae69063c7fbe07e841f29eea9153058ffd993a6b65c833994c
title: ccdw_dim_payment_method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_payment_method.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_payment_method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff79992295cdbe170ba7a705c7ef9558876c2587f89109a75a814ae291ef2072
products:
  - B2C Commerce
---
# ccdw_dim_payment_method

This table lists available payment methods.

| Column Alias             | Data Type | Key    | Description                                        | Index? |
| ------------------------ | --------- | ------ | -------------------------------------------------- | ------ |
| `payment_method_id (PK)` | SMALLINT  | **PK** | Unique identifier for a payment method.            | Yes    |
| `npayment_method_id`     | VARCHAR   |        | Normalized payment method identifier.              | Yes    |
| `display_name`           | VARCHAR   |        | User-friendly display name for the payment method. | No     |


