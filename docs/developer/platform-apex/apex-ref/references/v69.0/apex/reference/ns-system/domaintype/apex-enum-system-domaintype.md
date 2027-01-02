---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a49a14ade0e36f7abac11cd0135b0cac00b43ad3f4a2dc71d07979575c7a4c3a
title: DomainType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/domaintype/apex-enum-system-domaintype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-domaintype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f5b1ab22b0266b31d5ef0139d4d038da6610ec364a9bbce8e75b9c3681faecb
products:
  - Salesforce Platform
---

# DomainType Enum

Specifies the domain type for a [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/domain/apex-class-system-domain.md).

## Usage

Use the `DomainType` enum to obtain the type of a domain parsed through the [System.DomainParser](https://developer.salesforce.com/docs/platform/apex-ref/references/domainparser/apex-class-system-domainparser.md) class.

## Enum Values

The following are the values of the `System.DomainType` enum. These values only apply to Salesforce-hosted domains.

|Value|Description|
|-----|-----------|
|`CMS_DOMAIN`|Content Management System (CMS) public channel domains.|
|`CONTENT_DOMAIN`|Domains that serve content (files) stored in Salesforce.|
|`CUSTOMER_360_ADMIN_DOMAIN`|Customer 360 Data Manager domains.|
|`CUSTOMER_360_DOMAIN`|Customer 360 Data Manager Admin domains.|
|`EXPERIENCE_CLOUD_SITES_BUILDER_DOMAIN`|Experience Builder for Experience Cloud sites domains.|
|`EXPERIENCE_CLOUD_SITES_DOMAIN`|Salesforce-hosted domains that serve Experience Cloud sites.|
|`EXPERIENCE_CLOUD_SITES_LIVE_PREVIEW_DOMAIN`|Experience Builder Live Preview domains.|
|`EXPERIENCE_CLOUD_SITES_PREVIEW_DOMAIN`|Experience Builder Preview domains.|
|`LIGHTNING_CONTAINER_COMPONENT_DOMAIN`|Lightning Container Component domains.|
|`LIGHTNING_DOMAIN`|Domains that serve Lighting pages.|
|`ORG_MY_DOMAIN`|My Domain login domains.|
|`SALESFORCE_SITES_DOMAIN`|Salesforce-hosted domains that serve Salesforce Sites.|
|`SETUP_DOMAIN`|The Salesforce-hosted domain that serves Setup pages.|
|`VISUALFORCE_DOMAIN`|Domains that serve Visualforce pages.|

