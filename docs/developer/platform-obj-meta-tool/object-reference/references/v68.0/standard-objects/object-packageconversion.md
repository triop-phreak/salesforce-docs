---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb995042a6ce350e2cad1d8f1fc328d1f8ecea7004204206fad1e3582570c4b6
title: PackageConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-packageconversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-packageconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: add357c980f73b2ed6e168c1e7c6d803e0ebb39c5859bd391e193f916aac55e9
products:
  - Salesforce Platform
---
# PackageConversion

## Version

Introduced in API version 49.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### ConvertedFromPackageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ConvertedFromPackage
- **Relationship type:** relationship
- **Refers to:** SubscriberPackage

### ConvertedToPackageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ConvertedToPackage
- **Relationship type:** relationship
- **Refers to:** SubscriberPackage

### DevHub

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### DevHubOrgId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DevHubOrg
- **Relationship type:** relationship
- **Refers to:** AllOrganization

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### FinalizedVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** FinalizedVersion
- **Relationship type:** relationship
- **Refers to:** SubscriberPackageVersion

### FinalizedVersionNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

