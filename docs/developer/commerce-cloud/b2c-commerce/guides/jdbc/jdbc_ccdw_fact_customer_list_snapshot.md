---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 779966f470f86b03af1030a88252c571e203801906e86b8f186502e340471249
title: ccdw_fact_customer_list_snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_fact_customer_list_snapshot.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_fact_customer_list_snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebef5543ef5b6fd964b2e36a54e99299891f294a40edf67071543c0556d85884
products:
  - B2C Commerce
---
# ccdw_fact_customer_list_snapshot

This table provides snapshots of customer list metrics over time.

| Column Alias                   | Data Type | Key    | Description                                                                                        | Index? |
| ------------------------------ | --------- | ------ | -------------------------------------------------------------------------------------------------- | ------ |
| `customer_list_record_id (PK)` | BIGINT    | **PK** | Unique identifier for a customer list snapshot record.                                             | No     |
| `ncustomer_list_id`            | VARCHAR   |        | Normalized customer list identifier.                                                               | No     |
| `utc_record_timestamp`         | TIMESTAMP |        | UTC timestamp of the snapshot.                                                                     | No     |
| `utc_record_day_id`            | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_date`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_date.md) for the UTC record day.                    | No     |
| `utc_record_time_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_time`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_time.md) for the UTC record time.                   | No     |
| `utc_update_timestamp`         | TIMESTAMP |        | Last modified UTC timestamp of this record.                                                        | Yes    |
| `std_record_timestamp`         | TIMESTAMP |        | Timestamp of the snapshot, in standard time.                                                       | No     |
| `std_record_day_id`            | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_date`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_date.md) for the standard record day.               | No     |
| `std_record_time_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_time`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_time.md) for the standard record time.              | No     |
| `std_record_timezone_id`       | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_timezone`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_timezone.md) for the standard record time zone. | No     |
| `site_id`                      | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                                           | No     |
| `num_customers`                | INTEGER   |        | Total number of registered customers at the time of snapshot.                                      | No     |
