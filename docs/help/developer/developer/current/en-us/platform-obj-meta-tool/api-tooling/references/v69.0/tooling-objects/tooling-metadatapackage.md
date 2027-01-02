---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98af227cda2e2f31f0866223970f5cf16eedb9707bff79167d8b49cdc2a25a53
title: MetadataPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-metadatapackage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatapackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c65ed50704563ec2dfc14058a5902b325bd8f334d4734ec209dd499346d8382
products:
  - Salesforce Platform
---

# MetadataPackage

Represents a package that has been developed in the org you’re logged in to. Applies to unlocked, unmanaged, first-generation, and second-generation managed packages.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the package.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For first-generation and second-generation managed packages, and unlocked packages with namespaces, this field is the namespace prefix assigned to the package. For unmanaged packages, or no-namespace unlocked packages, this field is blank.

### PackageCategory

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** The type of package.

The default value is `Package`.
- **Possible values:**
  - **Package** — Package (default) — Represents either an unmanaged package or a first-generation managed package.
  - **Application** — Application
  - **Module** — Module
  - **Package2** — Artifact — Represents either an unlocked package or a second-generation managed package.
- **Default value:** Package

