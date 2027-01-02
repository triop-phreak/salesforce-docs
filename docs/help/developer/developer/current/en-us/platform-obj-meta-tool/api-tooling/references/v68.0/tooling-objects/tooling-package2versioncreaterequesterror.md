---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 102f31f616fdcbd70cce6bbace9fa83302c8a18fd643a39c1eba35ae5c02ff1d
title: Package2VersionCreateRequestError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-package2versioncreaterequesterror.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-package2versioncreaterequesterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adafdf5416b5d7a1260a522a00f1bcbc011dd8846f1a24f2c3765b0b853532ab
products:
  - Salesforce Platform
---
# Package2VersionCreateRequestError

Represents an error encountered while creating a second-generation managed package or an unlocked package version.

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Message

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The error that was encountered during the creation of a package version.

### ParentRequestId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Package2VersionCreateRequest that encountered an error.
- **Relationship name:** ParentRequest
- **Relationship type:** relationship
- **Refers to:** [Package2VersionCreateRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-package2versioncreaterequest.html)

