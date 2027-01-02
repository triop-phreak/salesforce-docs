---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b30c6dfc468d5c637f9bd84eb23a7e3413018281d2dbd1cf59b48d6d9af853f4
title: FlowTestView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowtestview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowtestview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e2eeaf02c192ce96795cbfa278a5aa5ac4c578cdad203a52fa7b4e105b93c81
products:
  - Salesforce Platform
---
# FlowTestView

Represents the description of a flow test associated with a flow definition.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of the flow test associated with the flow test view.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the flow test associated with this flow test view.

### FlowDefinitionViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the flow definition associated with the flow test view.

This is a relationship field.

### FlowTestApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the flow test associated with the flow test view.

### FlowTestLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the flow test associated with the flow test view.

