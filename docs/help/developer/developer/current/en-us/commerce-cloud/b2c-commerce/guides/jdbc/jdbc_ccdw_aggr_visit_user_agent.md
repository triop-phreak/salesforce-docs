---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e092d1a8bed54881e357a5c1b9a83140db16281e13b53db80fcbe50b5940bad5
title: ccdw_aggr_visit_user_agent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_visit_user_agent.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_visit_user_agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f45ba929827926e2572fc6f71bc6c86ff5fd8656f1f3a6ba98198e459baed83
products:
  - B2C Commerce
---
# ccdw_aggr_visit_user_agent

This table summarizes visits by user agent details.

> **Note:** This table is constrained by IP Address Filters configured in Business Manager.

| Column Alias         | Data Type | Key    | Description                                                                            | Index? |
| -------------------- | --------- | ------ | -------------------------------------------------------------------------------------- | ------ |
| `visit_date`         | DATE      |        | Date of the visit.                                                                     | No     |
| `site_id`            | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                               | No     |
| `registered`         | BOOLEAN   |        | Boolean indicating if the visitor was registered.                                      | No     |
| `device_class_code`  | VARCHAR   | **FK** | Foreign key to [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md).                   | No     |
| `locale_code`        | VARCHAR   | **FK** | Foreign key to [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).                           | No     |
| `ua_class`           | VARCHAR   |        | User agent classification (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)). | No     |
| `ua_family`          | VARCHAR   |        | User agent family (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).         | No     |
| `ua_engine`          | VARCHAR   |        | User agent engine (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).         | No     |
| `ua_os`              | VARCHAR   |        | Operating system (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).          | No     |
| `ua_os_family`       | VARCHAR   |        | Operating system family (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).   | No     |
| `device_class_code`  | VARCHAR   |        | Device class code (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).         | No     |
| `device_market_name` | VARCHAR   |        | Device market name (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).        | No     |
| `device_brand`       | VARCHAR   |        | Device brand (from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md)).              | No     |
| `num_visits`         | INTEGER   |        | Total number of visits for this user agent.                                            | No     |


