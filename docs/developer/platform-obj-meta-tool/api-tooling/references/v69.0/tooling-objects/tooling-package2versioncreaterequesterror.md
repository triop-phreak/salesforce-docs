---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba984373c7acfc88b4fb3bf5d5d2153f1708006923a0c75ecc1d984581b85f96
title: Package2VersionCreateRequestError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-package2versioncreaterequesterror.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-package2versioncreaterequesterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dbd7fa05c3057f88346d7ba1c3b60b578ddd3a0d848fedd8fc4e1bcd35b784c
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

