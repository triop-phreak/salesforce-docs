---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b1b8917afb198b2306083721bdf86168514c1a538a781a7f81589cff332e345
title: MarketingHierarchyNodeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-marketinghierarchynodedef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchynodedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cfdfe07bc90fb76b3a0ac44433b1ffb7b0358635fc8dfdc5dc5c0a96aab7fde
products:
  - Salesforce Platform
---
# MarketingHierarchyNodeDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### associatedObjectType

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### sequence

- **Type:** int
- **Required:** Yes

