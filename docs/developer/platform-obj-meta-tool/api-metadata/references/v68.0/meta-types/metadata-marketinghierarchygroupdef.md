---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a39e575426a732723deb21f8c54ac1b34714747246946b68c3f04a1e1cd358a6
title: MarketingHierarchyGroupDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-marketinghierarchygroupdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchygroupdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d8bd29a6fa9b02098593c4669cfd3b0e3081f07ef9e5720a5cfead8aabac858
products:
  - Salesforce Platform
---
# MarketingHierarchyGroupDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### usageType

- **Type:** MktHierarchyGroupUsageType (enumeration of type string)
- **Required:** Yes

