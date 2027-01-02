---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4a31b92a923c5819613dc5b2c11d234ff2bf271f3bcc6064e1152a803218592
title: EmbeddedServiceFlowConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-embeddedserviceflowconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-embeddedserviceflowconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e610e7464fe07bbc9d697a23adbb93ad5a6e5f67bd65a7c42f3febbb6f66865e
products:
  - Salesforce Platform
---

# EmbeddedServiceFlowConfig

Represents a setup node for creating an embedded flow.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmbeddedServiceFlowConfig components are stored in the `developer_name.EmbeddedServiceFlowConfig` file in the `EmbeddedServiceFlowConfig` folder.

## Version

Introduced in API version 45.0.

## Fields

### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the embedded flow is enabled (`true`) or not (`false`). Defaults to `false`.

## Declarative Metadata Sample Definition

The following is an example of an EmbeddedServiceFlowConfig file.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmbeddedServiceFlowConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <enabled>true</enabled>
</EmbeddedServiceFlowConfig>
```

