---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbff04bd5a41161b19fe0c34aede4890f8aba43238a4f3650a139cc7b977b0ac
title: SfdcPartnerPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerpackage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4837a8802e2d6ff3a892cb3737ad3ee9653936c6aeceadb1bd355c999c291068
products:
  - Salesforce Platform
---
# SfdcPartnerPackage

Represents a managed package owned by a partner in a Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`

## Fields

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The prefix of the namespace where this package lives.

### Package

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The external ID of the associated managed package.

### PackageName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The public name of the associated package.

