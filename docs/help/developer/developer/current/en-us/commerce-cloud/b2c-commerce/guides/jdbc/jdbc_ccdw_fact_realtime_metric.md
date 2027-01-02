---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f24068757442e68871a9a178f763e876c42f7b77e685450b795129aaaf69c4fe
title: ccdw_fact_realtime_metric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_fact_realtime_metric.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_fact_realtime_metric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865ff21c7396d00d0141a27871c4aef74708e5fa099dd67afd0486710504e4f9
products:
  - B2C Commerce
---
# ccdw_fact_realtime_metric

This table captures real time metrics.

| Column Alias   | Data Type    | Key    | Description                                     | Index? |
| -------------- | ------------ | ------ | ----------------------------------------------- | ------ |
| `metric_id`    | BIGINT       | **PK** | Unique identifier for real time metrics.        | Yes    |
| `metric_name`  | VARCHAR(100) |        | Name given to the real time metric.             | Yes    |
| `metric_value` | NUMERIC      |        | Value associated with the real time metric.     | No     |
| `create_date`  | TIMESTAMP    |        | Timestamp associated with the real time metric. | Yes    |


