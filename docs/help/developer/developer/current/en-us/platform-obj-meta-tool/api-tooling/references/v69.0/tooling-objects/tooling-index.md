---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a0b79d3e4ed273e86fa92c0089f5aece3deebc978a457f4647b724f5496f0b
title: Index
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-index.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-index.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2a0a4778a73066a36c7c39b5b5ba332b0a80f5ed1062a83e2d0b39874da2a4c
products:
  - Salesforce Platform
---

# Index

Represents the index defined within a custom big object.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the record in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API.

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This name is used to refer to the big object in the user interface. Available API version 41.0 and later.

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Master label for the Index. This internal label doesn’t get translated.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique string to distinguish this type from any others.

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of standard object that this record type is derived from. In this case, the parent big object.

### Type

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of index. Valid values are `PRIMARY` or `SECONDARY`.
- **Possible values:**
  - **PRIMARY** — Primary
  - **SECONDARY** — Secondary

## Usage

REST GET

```
{
  "attributes" : {
    "type" : "Index",
    "url" : "/services/data/v41.0/tooling/sobjects/Index/0c0D000000000GUIAY"
  },
  "Id" : "0c0D000000000GUIAY",
  "SobjectType" : "01ID0000000AwIcMAK",
  "DeveloperName" : "BigObject_PK",
  "MasterLabel" : "BigOBject_PK",
  ...
  "Type" : "PRIMARY"
}
```

