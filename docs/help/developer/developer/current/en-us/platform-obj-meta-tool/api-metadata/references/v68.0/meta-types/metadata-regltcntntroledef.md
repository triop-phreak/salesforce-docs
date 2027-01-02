---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70c04f1439ad508be691cebf1b5483f5b537fcbddd2b09066acdc00f972d994e
title: RegltCntntRoleDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-regltcntntroledef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-regltcntntroledef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91d5b02b610ab1a9623d6845ac5f0bba1a427fd390b2d704384d1736ac52c744
products:
  - Salesforce Platform
---
# RegltCntntRoleDef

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

### roleType

- **Type:** RegltCntntRoleType (enumeration of type string)
- **Required:** No

### sourceSystemIdentifier

- **Type:** string
- **Required:** No

### sourceSystemName

- **Type:** string
- **Required:** No

