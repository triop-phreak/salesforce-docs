---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d176baed5e2e872523fa2548dc10a78ffddec9d5c4bcb9b60425635cfe787919
title: ccdw_aggr_source_code_activation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_source_code_activation.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_source_code_activation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1428dd88f770fce3fd060c8e6a1cdb8e990fc614e71dee9c67ced95d8bcb765d
products:
  - B2C Commerce
---
# ccdw_aggr_source_code_activation

This table summarizes the activation of source codes.

| Column Alias             | Data Type | Key    | Description                                                                        | Index? |
| ------------------------ | --------- | ------ | ---------------------------------------------------------------------------------- | ------ |
| `activation_date`        | DATE      |        | Date of source code activation.                                                    | No     |
| `registered`             | BOOLEAN   |        | Boolean indicating if the user was registered.                                     | No     |
| `site_id`                | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                           | No     |
| `device_class_code`      | VARCHAR   | **FK** | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md).       | No     |
| `source_code_group_id`   | INTEGER   | **FK** | Foreign key to [`ccdw_dim_source_code_group`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_source_code_group.md). | No     |
| `source_code_status`     | VARCHAR   |        | Status of the source code.                                                         | No     |
| `num_activations`        | INTEGER   |        | Total number of source code activations.                                           | No     |
| `num_source_codes`       | INTEGER   |        | Number of distinct source codes activated.                                         | No     |
| `num_source_code_groups` | INTEGER   |        | Number of distinct source code groups activated.                                   | No     |


