---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e27835ac624d1549041e21e346a4d90095389a1a218329f32ee054d61e0928e8
title: ccdw_dim_source_code_group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_source_code_group.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_source_code_group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c0ff3cad192abdaacf821fd736d48a512976ba230295029f2ad00a4fac5ffd
products:
  - B2C Commerce
---
# ccdw_dim_source_code_group

This table categorizes source code groups, often used for tracking marketing channels.

| Column Alias                | Data Type | Key    | Description                                | Index? |
| --------------------------- | --------- | ------ | ------------------------------------------ | ------ |
| `source_code_group_id (PK)` | INTEGER   | **PK** | Unique identifier for a source code group. | Yes    |
| `nsource_code_group_id`     | VARCHAR   |        | Normalized source code group identifier.   | Yes    |


