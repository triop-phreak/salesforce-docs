---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2eaab9a93b03b37996d3c2ea658ae8f6aa48ac41121c8ac9f31d836b08f17a1
title: SfdcPartnerPermSetLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerpermsetlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpermsetlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44049ac916c53f1e4e8d162e87c35d63005692ab4db6d629d74ac9a9e3be1693
products:
  - Salesforce Platform
---
# SfdcPartnerPermSetLicense

Represents a Permission Set License Definition (PSLD) from a released managed package in a Partner Business Org (PBO) with the Go-To-Market app enabled. This object is available in API version 66.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The external ID and developer name of the Permission Set License Definition (PSLD).

### Id

- **Type:** string
- **Properties:** Defaulted on create, Filter, Group, idLookup, Sort
- **Description:** System field. The unique identifier for the record.

### PartnerPackageId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The associated package in which the PSLD is defined.

This field is a relationship field.
- **Relationship name:** PartnerPackage
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerPackage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpackage.html)

