---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980df011ddb58dba7c09d4137737a7f63a3a196f49788ea10539f2db8aa7933a
title: ExportGlobalDataConfiguration document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/exportglobaldataconfiguration.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/exportglobaldataconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4845842b6d91245dd56c9662eeddb91ec59f520b3e8a369fe33fd33de6d6921
products:
  - B2C Commerce
---
# ExportGlobalDataConfiguration document

Document representing a configuration for the global data units which should be exported.

| Property                  | Type    | Constraints | Description                                                                                                                                                                                                       |
| :------------------------ | :------ | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| access_roles              | Boolean |             | Access roles of the organization.                                                                                                                                                                                 |
| all                       | Boolean |             | Flag, if all Global Data should be exported.                                                                                                                                                                      |
| csc_settings              | Boolean |             | Settings for Customer Service Center customization.                                                                                                                                                               |
| csrf_whitelists           | Boolean |             | CSRF Allowlists. Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object name. |
| custom_preference_groups  | Boolean |             | Custom Preference Groups (Meta Data).                                                                                                                                                                             |
| custom_quota_settings     | Boolean |             | Custom quota settings of the instance.                                                                                                                                                                            |
| custom_types              | Boolean |             | Custom Types (Meta Data).                                                                                                                                                                                         |
| geolocations              | Boolean |             | Geolocations of the organization.                                                                                                                                                                                 |
| global_custom_objects     | Boolean |             | Global custom objects.                                                                                                                                                                                            |
| job_schedules             | Boolean |             | Scheduled job definitions.                                                                                                                                                                                        |
| job_schedules_deprecated  | Boolean |             | Deprecated scheduled job definitions.                                                                                                                                                                             |
| locales                   | Boolean |             | Locales.                                                                                                                                                                                                          |
| meta_data                 | Boolean |             | System object type extensions and custom object type extensions.                                                                                                                                                  |
| oauth_providers           | Boolean |             | OAuth providers.                                                                                                                                                                                                  |
| ocapi_settings            | Boolean |             | Global OCAPI settings.                                                                                                                                                                                            |
| page_meta_tags            | Boolean |             | Page meta tag definitions.                                                                                                                                                                                        |
| preferences               | Boolean |             | Global preferences.                                                                                                                                                                                               |
| price_adjustment_limits   | Boolean |             | Price adjustment limits for all roles.                                                                                                                                                                            |
| services                  | Boolean |             | Service definitions from the service framework.                                                                                                                                                                   |
| sorting_rules             | Boolean |             | Global sorting rules.                                                                                                                                                                                             |
| static_resources          | Boolean |             | Global static resources.                                                                                                                                                                                          |
| system_type_definitions   | Boolean |             | System Type Definitions (Meta Data).                                                                                                                                                                              |
| users                     | Boolean |             | Users of the organization.                                                                                                                                                                                        |
| webdav_client_permissions | Boolean |             | Global WebDAV Client Permissions.                                                                                                                                                                                 |
