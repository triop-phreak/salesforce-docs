---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 406b24641dc31330590e0a51d1df184c91472231839ea14d79a06061fb67f61c
title: DataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datasource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 518f772be8a451d7368267ea65ae16ca0890c012d967abb3f42915ca64500ea6
products:
  - Salesforce Platform
---

# DataSource

Used to represent the system where the data was sourced. This object is always needed when creating a Data Stream Definition.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataSource components have the suffix `dataSource` and are stored in the `mktDataSources` folder.

## Version

Introduced in API version 50.0.

## Special Access Rules

You need the Salesforce CustomizeApplication permission to access this object.

## Fields

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The UI name for the Data Source.

### prefix

- **Type:** string
- **Required:** Yes
- **Description:** Required. Prefix for the Data Source to make Data Source Object records unique.

