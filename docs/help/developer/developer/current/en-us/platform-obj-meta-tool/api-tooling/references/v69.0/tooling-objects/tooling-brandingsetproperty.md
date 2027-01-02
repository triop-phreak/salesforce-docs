---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a12f7b8341f006fd19fdc82fc07a9d261ec05c19e523ee728def3e3bbb69b018
title: BrandingSetProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-brandingsetproperty.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-brandingsetproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81f04c2d39c8c8c4ff1691ecc9cad12bad67c3b931143afe0f74e8d60614c6c1
products:
  - Salesforce Platform
---
# BrandingSetProperty

Represents a branding set property in the Theme panel in Experience Builder.

## Version

Introduced in API version 48.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### BrandingSetId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the [BrandingSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-brandingset.md).
- **Relationship name:** BrandingSet
- **Relationship type:** masterdetail
- **Refers to:** [BrandingSet](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-brandingset.html)

### PropertyName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the branding set property, such as `TextColor`.

### PropertyValue

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The value of the branding set property, such as `#333`.

