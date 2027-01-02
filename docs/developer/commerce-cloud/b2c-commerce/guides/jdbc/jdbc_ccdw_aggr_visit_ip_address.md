---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b4d998946412dbdd4a53d345bab35150c569abdf0ba7ae558978b9a75029beb
title: ccdw_aggr_visit_ip_address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_visit_ip_address.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_visit_ip_address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d90f78858bc302206997a490e4a27cd716beb0d11cb7c85dcc1ac031c36f530
products:
  - B2C Commerce
---
# ccdw_aggr_visit_ip_address

This table summarizes visits by IP address.

> **Note:** This table contains robot traffic and is not constrained by IP Address Filters configured in Business Manager.

| Column Alias        | Data Type | Key    | Description                                                                  | Index? |
| ------------------- | --------- | ------ | ---------------------------------------------------------------------------- | ------ |
| `visit_date`        | DATE      |        | Date of the visit.                                                           | No     |
| `site_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                     | No     |
| `registered`        | BOOLEAN   |        | Boolean indicating if the visitor was registered.                            | No     |
| `device_class_code` | VARCHAR   | **FK** | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md). | No     |
| `locale_code`       | VARCHAR   | **FK** | Locale code from [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).               | No     |
| `ip_address`        | VARCHAR   |        | Masked IP address of the visitor.                                            | No     |
| `num_visits`        | INTEGER   |        | Total number of visits from this IP address.                                 | No     |


