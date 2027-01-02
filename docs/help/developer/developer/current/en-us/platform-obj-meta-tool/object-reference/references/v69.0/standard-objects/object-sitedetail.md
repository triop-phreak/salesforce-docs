---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71932e5e902b41f99547b499cc56ce351693b9858ca03104c7a7a81d0fcd510a
title: SiteDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sitedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sitedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dd3776f34c36fba8a7d3089bc24cd1c942de3dc6784c580540099d95180eb23
products:
  - Salesforce Platform
---
# SiteDetail

Represents the details of a Salesforce site or Experience Cloud site.

**note:** SiteDetail fields are exposed in SOAP API version 45.0 and later. You can use Tooling API to query for SiteDetail fields in guest user mode in API version 44.0 and earlier. In API version 45.0 and later, use SOAP API to get this data in guest user mode. SiteDetail is still exposed in Tooling API to User Profiles with the ViewSetup permission.

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Site object.

### IsRegistrationEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the site allows users to sign up.

### SecureUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The URL of the website.

