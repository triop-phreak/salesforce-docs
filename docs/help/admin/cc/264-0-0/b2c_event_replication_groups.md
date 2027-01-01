---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e41037d73e278977a598e056631c3bb1ea8feee2e21ae1e5b2c9ab3ec629cea
title: Replication Group IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_replication_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: befa57e7e4266c54621344a13d8e80bd802928efc03be9d8bc768916d7bd647d
description: Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replication Group IDs

Replication events carry one or more B2C Commerce replication groups in their payload. Each replication group identifies a unit of data that participated in the replication. Use this page to look up what a given group ID covers.

## Replication Group Schema

Replication groups in B2C Commerce events use this schema.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | Yes | Machine-readable group identifier (see the group ID tables in this topic) |
| `type` | string | Yes | Group scope: `ORGANIZATION`, `SITE`, or `REPOSITORY` |
| `domain` | string | No | Domain name for repository-scoped groups (such as the catalog or site name) |

## Organization-level group IDs

These are the B2C Commerce organization-level replication group IDs.

`type` = `ORGANIZATION`

| ID | Description |
| --- | --- |
| `ORGANIZATION_CATALOG` | All catalogs |
| `ORGANIZATION_CATALOG_STATIC` | Static content for all catalogs |
| `ORGANIZATION_CSC_SETTINGS` | Customer Service Center settings |
| `ORGANIZATION_CSRF_WHITELIST_PIPELINES` | CSRF allowlist pipeline/start nodes |
| `ORGANIZATION_CUSTOMERLIST` | All customer lists |
| `ORGANIZATION_CUSTOM_OBJECT` | Organization custom objects |
| `ORGANIZATION_TYPE_DEFINITION` | Custom object types and system extensions |
| `ORGANIZATION_REFERENCE_DATA` | Geolocation data |
| `ORGANIZATION_LIBRARY` | All shared libraries |
| `ORGANIZATION_OAUTH_PROVIDERS` | OAuth providers |
| `ORGANIZATION_OCAPI_SETTINGS` | Global OCAPI settings |
| `ORGANIZATION_PAGE_META_TAGS` | Page meta tag definitions |
| `ORGANIZATION_PREFERENCE` | Organization preferences |
| `ORGANIZATION_PREFERENCE_CUSTOM` | Custom preferences only |
| `ORGANIZATION_PREFERENCE_SYSTEM` | System preferences only |
| `ORGANIZATION_PRICE_BOOK` | All price books |
| `ORGANIZATION_SITE` | All sites |
| `ORGANIZATION_STATIC_CONTENT` | Global static content |
| `ORGANIZATION_WEBDAV_CLIENT_PERMISSIONS` | WebDAV client permissions |
| `ORGANIZATION_SORTING` | Global sorting rules |
| `ORGANIZATION_PAYMENTS_CONFIG` | Payments configuration |
| `ORGANIZATION_ASSIGNMENT` | Assignments and qualifiers |

## Site-Level Group IDs

These are the B2C Commerce site-level replication group IDs.

`type` = `SITE`

| ID | Description |
| --- | --- |
| `SITE_ABTEST` | A/B tests and experiences |
| `SITE_ABTEST_ONLY` | A/B tests only |
| `SITE_ACTIVEDATAFEED` | Active data feed definitions |
| `SITE_CACHE_SETTINGS` | Cache settings |
| `SITE_CONTENT` | Content library |
| `SITE_COUPON` | Coupons |
| `SITE_CUSTOMER_GROUP` | Customer groups |
| `SITE_CUSTOM_OBJECT` | Site-specific custom objects |
| `SITE_DYNAMIC` | Dynamic content |
| `SITE_OCAPI_SETTINGS` | Site OCAPI settings |
| `SITE_PAYMENT_METHOD` | Payment configuration |
| `SITE_PREFERENCE` | Site preferences |
| `SITE_PREFERENCE_SYSTEM` | Site system preferences |
| `SITE_PREFERENCE_CUSTOM` | Site custom preferences |
| `SITE_PROMOTION` | Campaigns and promotions |
| `SITE_SEARCH_INDEX` | Search indexes |
| `SITE_SHIPPING_METHOD` | Shipping methods |
| `SITE_SLOT` | Content slots |
| `SITE_SORTING` | Site-specific sorting |
| `SITE_SOURCECODE` | Source codes |
| `SITE_STORE` | Stores |
| `SITE_TAX` | Taxation settings |
| `SITE_URL` | Storefront URLs |
| `SITE_URL_CATEGORY` | Catalog URLs |
| `SITE_URL_FOLDER` | Content URLs |
| `SITE_URL_PIPELINE` | Pipeline URLs |
| `SITE_URL_REDIRECT` | URL redirects |

## Repository-Level Group IDs

`type` = `REPOSITORY`. B2C Commerce repository-scoped groups identify a specific named resource—the `domain` field carries the resource name.

| ID | Description |
| --- | --- |
| `CATALOG` | Specific catalog (domain contains catalog name) |
| `CATALOG_STATIC` | Specific catalog static content |
| `SITE` | Specific site (domain contains site name) |
| `LIBRARY` | Specific library (domain contains library name) |
| `PRICE_BOOK` | Specific price book (domain contains price book name) |

#### See Also

- [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")
- [Process-Level Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5 "Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.")