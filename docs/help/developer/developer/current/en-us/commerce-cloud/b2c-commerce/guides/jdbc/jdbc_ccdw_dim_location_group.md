---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6e6e724991ec70354a095996878c3fad4ad79c488b10eec555be7e8ce8b2667
title: ccdw_dim_location_group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_location_group.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_location_group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eba8f9d0f2b79e54ac0da99df5d2d4217ae68f1a83fd5a7c7a8d12bf6a51a543
products:
  - B2C Commerce
---
# ccdw_dim_location_group

This table groups physical locations together.

| Column Alias             | Data Type | Key    | Description                             | Index? |
| ------------------------ | --------- | ------ | --------------------------------------- | ------ |
| `location_group_id (PK)` | INTEGER   | **PK** | Unique identifier for a location group. | Yes    |
| `nlocation_group_id`     | VARCHAR   |        | Normalized location group identifier.   | Yes    |


