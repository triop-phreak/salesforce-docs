---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28dcfc37e04366dda380399a067bcc06f583a7e1f727c1b1f5eb44181e019545
title: ccdw_dim_location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_location.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a6c40f7c5f4bf36bee23ea69f7e33f8ee8902b3c91b315b4c552b3df3fe2c3d
products:
  - B2C Commerce
---
# ccdw_dim_location

This table represents individual physical locations, likely for inventory or shipping.

| Column Alias       | Data Type | Key    | Description                       | Index? |
| ------------------ | --------- | ------ | --------------------------------- | ------ |
| `location_id (PK)` | INTEGER   | **PK** | Unique identifier for a location. | Yes    |
| `nlocation_id`     | VARCHAR   |        | Normalized location identifier.   | Yes    |


