---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 024d51a5494840a4fec56e438f78bc932d9a4713fbe5567cacc1c434a331da2e
title: ccdw_aggr_visit_checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_visit_checkout.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_visit_checkout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 941a800d32349b668342a799638984e54ca2ed085d86eda172c98c6c4147fd78
products:
  - B2C Commerce
---
# ccdw_aggr_visit_checkout

This table summarizes visitor progression through checkout steps.

> **Note:** This table is constrained by IP Address Filters configured in Business Manager.

| Column Alias        | Data Type | Key    | Description                                                                  | Index? |
| ------------------- | --------- | ------ | ---------------------------------------------------------------------------- | ------ |
| `visit_date`        | DATE      |        | Date of the visit.                                                           | No     |
| `site_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                     | No     |
| `registered`        | BOOLEAN   |        | Boolean indicating if the visitor was registered.                            | No     |
| `device_class_code` | VARCHAR   | **FK** | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md). | No     |
| `locale_code`       | VARCHAR   | **FK** | Locale code from [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).               | No     |
| `step_number`       | INTEGER   |        | The numerical order of the checkout step.                                    | No     |
| `step_name`         | VARCHAR   |        | Name of the checkout step.                                                   | No     |
| `num_hits`          | INTEGER   |        | Number of hits on this checkout step.                                        | No     |
| `num_visits`        | INTEGER   |        | Number of visits that reached this checkout step.                            | No     |


