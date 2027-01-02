---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 658d6212822515a3f7e080384d4ef35872548f674eaae22eb35039ff7b13fb84
title: ccdw_aggr_search_conversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_search_conversion.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_search_conversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93e620d1b80f0ef35ae3bbe87072da0d0b59013828b159edaede0f7ffb891d49
products:
  - B2C Commerce
---
# ccdw_aggr_search_conversion

This table tracks conversion rates related to search queries. Records are included only when one or more orders resulted from the search query. To calculate the search conversion rate for a query, divide the `num_orders` from this table by the total number of searches for that query from [`ccdw_aggr_search`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_search.md).

> **Note:** This table is constrained by IP Address Filters configured in Business Manager.

| Column Alias        | Data Type | Key    | Description                                                                  | Index? |
| ------------------- | --------- | ------ | ---------------------------------------------------------------------------- | ------ |
| `search_date`       | DATE      |        | Date of the search activity.                                                 | Yes    |
| `site_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                     | Yes    |
| `registered`        | BOOLEAN   |        | Boolean indicating if the user was registered.                               | Yes    |
| `device_class_code` | VARCHAR   | **FK** | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md). | Yes    |
| `locale_code`       | VARCHAR   | **FK** | Locale code from [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).               | Yes    |
| `query`             | VARCHAR   |        | The actual search query entered.                                             | Yes    |
| `has_results`       | BOOLEAN   |        | Boolean indicating if the search query yielded results.                      | No     |
| `num_searches`      | INTEGER   |        | Total number of searches for this query.                                     | No     |
| `num_visits`        | INTEGER   |        | Total number of visits associated with this query.                           | No     |
| `num_orders`        | INTEGER   |        | Total number of orders resulting from this query.                            | No     |
| `num_units`         | INTEGER   |        | Total number of units sold resulting from this query.                        | No     |
| `std_revenue`       | NUMERIC   |        | Total revenue in standard currency resulting from this query.                | No     |


