---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6213276ccd08ab69c28ef21d3d8f27c8200e6bf8b6b528f6354611780b64dffc
title: ccdw_dim_business_channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_business_channel.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_business_channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c467822efa684012237adcc8d329eb3b5723588bc16f69ed514a639847fce72
products:
  - B2C Commerce
---
# ccdw_dim_business_channel

This table categorizes different business channels.

| Column Alias               | Data Type | Key    | Description                                                                                       | Index? |
| -------------------------- | --------- | ------ | ------------------------------------------------------------------------------------------------- | ------ |
| `business_channel_id (PK)` | SMALLINT  | **PK** | Unique identifier for a business channel.                                                         | Yes    |
| `business_type`            | VARCHAR   |        | Type of business (for example, "B2C", "B2B").                                                     | Yes    |
| `order_channel`            | VARCHAR   |        | Channel through which an order was placed (for example, "Storefront", "Customer Service Center"). | Yes    |


