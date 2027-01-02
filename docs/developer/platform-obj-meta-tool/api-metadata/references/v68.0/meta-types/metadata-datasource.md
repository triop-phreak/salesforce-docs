---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6718961099dccfa0bac8f3862a04aea08d12c08a802f21aa0d36cea38e490ddb
title: DataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-datasource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d8c77c8f9c172d00652ea5f22565f70a17ea26dd495b9f7ab354bff83f4e58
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

