---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b3b113547b9029e23e86f3fa3c65978160b4ace682ec508edf6540fbe36cec2
title: ccdw_dim_locale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/jdbc/jdbc_ccdw_dim_locale.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc_ccdw_dim_locale.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20c51ce8a854b2f7a4913f45d5292018a270b54653327a1077a684750d2a5310
products:
  - B2C Commerce
---
# ccdw_dim_locale

This table stores information about different locales, such as language and country settings.

| Column Alias     | Data Type | Key    | Description                                                   | Index? |
| ---------------- | --------- | ------ | ------------------------------------------------------------- | ------ |
| `locale_id (PK)` | SMALLINT  | **PK** | Unique identifier for a locale.                               | Yes    |
| `language`       | VARCHAR   |        | Language code (for example, "English", "French").             | No     |
| `country`        | VARCHAR   |        | Country code (for example, "United States", "Great Britain"). | No     |
| `locale_tag`     | VARCHAR   |        | Full locale tag (for example, "en-US").                       | No     |
| `locale_code`    | VARCHAR   |        | Abbreviated locale code.                                      | Yes    |
| `display_name`   | VARCHAR   |        | User-friendly display name for the locale.                    | No     |


