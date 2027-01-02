---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f60d49c5016ee2c14c1bf1a32019dda970ad64eb26be5b47f158352dda9051e
title: SiteDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-sitedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sitedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ab1eb13e49d0b8b34fa16467f76adb4eca4c385fa1f87ea4dbde8053649d260
products:
  - Salesforce Platform
---
# SiteDetail

Represents the details of a Salesforce site or Experience Cloud site.

**note:** SiteDetail fields are exposed in SOAP API version 45.0 and later. You can use Tooling API to query for SiteDetail fields in guest user mode in API version 44.0 and earlier. In API version 45.0 and later, use SOAP API to get this data in guest user mode. SiteDetail is still exposed in Tooling API to User Profiles with the ViewSetup permission.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Site object.

### IsRegistrationEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the site allows users to sign up.
- **Default value:** false

### SecureUrl

- **Type:** url
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The URL of the website.

