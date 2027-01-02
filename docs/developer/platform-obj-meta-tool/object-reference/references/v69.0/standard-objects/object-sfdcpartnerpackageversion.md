---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b5e586382d6a30a4b91d2d07fd1c55a6fc197f3a09ec33210eb505f7f814d1
title: SfdcPartnerPackageVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerpackageversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpackageversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20b2ea1d691992ebda9b7f4c6ac4b92cc6bc6097d0fb641cd9a58041e202a8d0
products:
  - Salesforce Platform
---
# SfdcPartnerPackageVersion

Represents a released version of a first generation (1GP) or second generation (2GP) package in a Partner Business Org (PBO) with the Go-To-Market app enabled.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### Id

- **Type:** string
- **Properties:** Defaulted on create, Filter, Group, idLookup, Sort
- **Description:** System field. The unique identifier for the record.

### IsSecondGeneration

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the package is 2GP.
- **Default value:** false

### PackageVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 18-character external ID of the package version.

### PartnerPackageId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The partner package from which this package version was created.

This field is a relationship field.
- **Relationship name:** PartnerPackage
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerPackage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpackage.html)

### VersionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version name of the package.

### VersionNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version number of the package.

