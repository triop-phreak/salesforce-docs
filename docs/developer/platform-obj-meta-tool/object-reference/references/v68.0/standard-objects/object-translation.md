---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac251d9bf05c8689d96764076d332953528a1f9576f93c6a2ef0537a17d812b
title: Translation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-translation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-translation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fce020dcaab5e5a290ce245138420d582b6a639aeede626d12abf4ab850930f4
products:
  - Salesforce Platform
---
# Translation

The Translation object represents the languages enabled for translation in your Salesforce org.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - Your organization must be using Enterprise, Performance, Unlimited, or Developer edition.
- To view this object, you must have the “View Setup and Configuration” permission.
- To use the `create()`, `update()`, and `upsert()` calls, Translation Workbench must be enabled in your org.
- To manage translations, Translation Workbench must be enabled in your org. Specify translators for each language through the Translation Language Settings Setup page.

## Fields

### CanManage

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 18.0
- **Description:** Indicates whether the language is available for translation (`true`) or not (`false`).

Specify translators for each language through the Translation Language Setup page.
- **Default value:** false

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the translated values for this language display to users (`true`) or not (`false`).
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language code. See the Salesforce Help for a full list of languages and their codes.

