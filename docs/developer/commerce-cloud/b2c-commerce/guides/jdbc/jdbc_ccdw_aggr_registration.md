---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8251e0c21aa470fa2742c385ddd8bc24c0ab0f4103cd6982a04e03ce58d63112
title: ccdw_aggr_registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_aggr_registration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_aggr_registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40500d2b24e4cc1ab531d6b6dd1b3989135dcba02504356e4271f31a936f800b
products:
  - B2C Commerce
---
# ccdw_aggr_registration

This table summarizes customer registration activity.

| Column Alias        | Data Type | Key    | Description                                                                  | Index? |
| ------------------- | --------- | ------ | ---------------------------------------------------------------------------- | ------ |
| `registration_date` | DATE      |        | Date of customer registration.                                               | Yes    |
| `site_id`           | SMALLINT  | **FK** | Foreign key to [`ccdw_dim_site`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_site.md).                     | Yes    |
| `locale_code`       | VARCHAR   |        | Locale code from [`ccdw_dim_locale`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.md).               | Yes    |
| `device_class_code` | VARCHAR   |        | Device class code from [`ccdw_dim_user_agent`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_user_agent.md). | Yes    |
| `num_registrations` | INTEGER   |        | Total number of customer registrations.                                      | No     |


