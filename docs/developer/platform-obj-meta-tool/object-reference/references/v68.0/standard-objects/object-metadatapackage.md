---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf0ce83149b71b7a6e3572573e7312d0e2260bc560019f9deb91658e0dfa318d
title: MetadataPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-metadatapackage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metadatapackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c12634bbebbf49c0efd48ca0bf6088d90726e465bae5da5e7f0cbee2be08a57
products:
  - Salesforce Platform
---
# MetadataPackage

Represents a package that has been developed in the org you’re logged in to. Applies to unlocked, unmanaged, first-generation, and second-generation managed packages.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the package.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For first-generation and second-generation managed packages, and unlocked packages with namespaces, this field is the namespace prefix assigned to the package. For unmanaged packages, or no-namespace unlocked packages, this field is blank.

### PackageCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** The type of package.

The default value is Package.
- **Possible values:**
  - **Application** — Application
  - **Module** — Module
  - **Package** — Package — Represents either an unmanaged package or a first-generation managed package.
  - **Package2** — Package2 — Represents either an unlocked package or a second-generation managed package.

## Usage

Here are examples of the types of API queries you can perform.

| Query | String |
| --- | --- |
| Show all managed and unmanaged packages in the org | `SELECT Name, NamespacePrefix FROM MetadataPackage` |
| Show only managed packages in the org | `SELECT Name, NamespacePrefix FROM MetadataPackage WHERE NamespacePrefix <> ''` |

