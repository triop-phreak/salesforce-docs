---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b22bb1303d2d99d6a51dd4202f138aed9ac64dd797c2d4419968f3343b7eb6b4
title: StandardInvocableActionType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-standardinvocableactiontype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-standardinvocableactiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67a016102b30bbfb3d2cfc4fc3d08ac9338d4cdf98d180763420e7ee8755e0ce
products:
  - Salesforce Platform
---
# StandardInvocableActionType

Represents a collection of fields to set up granular user permissions for access to a standard invocable action in Flow Builder.

## Version

Introduced in API version 60.0.

This object is available in API versions 60.0 to 68.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Marketing Cloud Growth edition and the Manage Flow user permission or View Flows user permission are required.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name and namespace combination of the invocable action. This combination must be unique.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The language code of the invocable action. For a full list of supported languages and their codes, see [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5).

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** The label for the invocable action. This display value is the internal label that doesn’t get translated.

### Namespace

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the invocable action. Enter a value only if you’re using the invocable action in Flow Builder or with Apex.

