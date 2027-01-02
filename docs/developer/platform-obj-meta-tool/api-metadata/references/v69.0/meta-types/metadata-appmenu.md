---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaa8063888de1050cee63b62e0c3d5d3457950187cdc42c726dc2c4dc8d015bc
title: AppMenu
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appmenu.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appmenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6c0376ff52b3041720b6df8336f4a74df6e5e929dab8709a5c7c3f768b824b8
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

