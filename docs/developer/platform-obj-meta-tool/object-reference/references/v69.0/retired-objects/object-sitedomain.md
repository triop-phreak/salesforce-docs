---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 359c8b6b3c9caa72f58e9b53f6440747929e594a3f8bc4c9139071ace6d0d1b2
title: SiteDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-sitedomain.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-sitedomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d05df3eb65814cef6608d34ee3bed1f91b7a02b31c6016b5c36754f3f43319eb
products:
  - Salesforce Platform
---

# SiteDomain

SiteDomain is a read-only object, and a one-to-many replacement for the Site.TopLevelDomain field. This object is available in API version 21.0, and has been deprecated as of API version 26.0. In API version 26.0 and later, use the [Domain](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-domain.md) and [DomainSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-domainsite.md) objects instead.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules

- To access this object, Digital Experiences, Salesforce Sites, or Site.com must be enabled.
- Customer Portal users can’t access this object.
- To view this object, you must have the View Setup and Configuration permission.

## Fields

### Domain

- **Type**: url
- **Properties**: Filter, Sort
- **Description**: The branded custom Web address within the global namespace identified by this domain's type. In the Domain Name System (DNS) global namespace, this field is the custom Web address that you registered with a third-party domain name registrar. The custom Web address can be used to access the site of this domain.

### SiteId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The ID of the associated Site.

### DomainType

- **Type**: picklist
- **Properties**: Filter, Group, Sort, Nillable
- **Description**: The global namespace that this custom Web address belongs to. This value is set to DNS for custom Web addresses in the global DNS. This field is available in version 24.0 of the API.

## Usage

Use this read-only object to query the domains that are associated with each site in your organization.
