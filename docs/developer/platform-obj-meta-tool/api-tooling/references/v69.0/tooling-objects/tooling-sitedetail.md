---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 098439acd4faec5ebb0a06158db1ca7f0dba6e50177a8588c482930764a7d4da
title: SiteDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-sitedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sitedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9ee403955721098d1fe94c3ab26f31892734fb45e504e45bc036c166b66d065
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

