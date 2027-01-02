---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8239301b2399be74df32f21b292bce99cb7733f4618de57fc63898f546276d
title: ccdw_dim_traffic_source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_traffic_source.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_traffic_source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60a6033c2fbfd9a1ac383f1e153907c0fe076da57b7075e8e3bde61e8523977e
products:
  - B2C Commerce
---
# ccdw_dim_traffic_source

This table describes attributed external traffic sources.

| Column Alias             | Data Type | Key    | Description                                             | Index? |
| ------------------------ | --------- | ------ | ------------------------------------------------------- | ------ |
| `traffic_source_id (PK)` | SMALLINT  | **PK** | Unique identifier for a traffic source.                 | Yes    |
| `source`                 | VARCHAR   |        | The traffic source (for example, "google", "facebook"). | No     |
| `medium`                 | VARCHAR   |        | The traffic medium (for example, "organic", "paid").    | No     |
| `channel_type`           | VARCHAR   |        | The channel classification for the traffic source.      | No     |


