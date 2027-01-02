---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c443e81d717114bb0fe0fd9a0f0af18fe0a2c35a53f07fcae2ab7de74c2655f8
title: HeapDump
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-heapdump.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-heapdump.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31315e3d166990a6790feef0c257eef59f5159784743ae8b4eb6c8fcfc9f4052
products:
  - Salesforce Platform
---

# HeapDump

A complex type that represents a heap dump in an ApexExecutionOverlayResult object. Available from API version 28.0 or later.

## Fields

### className

- **Type**: string
- **Description**: The name of the Apex class or trigger.

### extents

- **Type**: array of TypeExtent
- **Description**: TypeExtent includes the following fields:

  - `collectionType`
  - `count`
  - `definition` (array of AttributeDefinition)
  - `extent` (array of HeapAddress)
  - `totalSize`
  - `typeName`

### heapDumpDate

- **Type**: dateTime
- **Description**: The date and time that the heap dump was captured.

### namespace

- **Type**: string
- **Description**: The namespace of the Apex class or trigger. Null if there is no namespace.

## Usage

Use heap dumps to capture structured debugging information.
