---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 092c83cb1c59392ec1b1063daaa5ff3bd9fd595ebdd6682f7f7357477e1248ec
title: AppMenu
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-appmenu.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appmenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 592c1e2508d12b6c21b915a667b359af44466be214458a17dc5a5d678d401288
products:
  - Salesforce Platform
---
# AppMenu

Represents the app menu or the Salesforce mobile navigation menu. Reserved for future use.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AppMenu components are stored in the **appMenus** directory. Files use the **.appMenu** file extension.

## Fields

### appMenuItems

- **Type:** [AppMenuItem[]](#appmenuitem-type)
- **Required:** No

## AppMenuItem Type

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### type

- **Type:** string
- **Required:** Yes

