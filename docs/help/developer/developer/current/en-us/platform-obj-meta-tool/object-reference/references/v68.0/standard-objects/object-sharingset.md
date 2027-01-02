---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a5de304ec73d2954cc6e08f9af9455ba330b411944fe2a030a7a25603701e67
title: SharingSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sharingset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c109c13d738ec606e2fe8725400765c24eb84a8079409945becfa70cd5a1dba
products:
  - Salesforce Platform
---
# SharingSet

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Sharing Set.

