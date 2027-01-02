---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f113457d421821210726482fcc07d16042083c5c733f97f9dac71d0aae32df63
title: EmbeddedServiceLabel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-embeddedservicelabel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-embeddedservicelabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40c78422952269743d2e508465cb2d70f531680af710a15b231e64bb452807ae
products:
  - Salesforce Platform
---
# EmbeddedServiceLabel

Represents a customized label in Embedded Chat or embedded Appointment Management.

## Version

Introduced in API version 44.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### CustomLabelName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The developer name for the custom label.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name containing `EmbeddedServiceConfig.labelKey`.

### EmbeddedServiceConfigDeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Developer name for the EmbeddedServiceConfig.

### LabelKey

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of label for this embedded component. The value corresponds to the label within a label group (substate of chat state or page type).

