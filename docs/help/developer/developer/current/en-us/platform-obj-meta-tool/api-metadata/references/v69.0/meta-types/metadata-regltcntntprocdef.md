---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fcc92088718edeb60dde17b29288a7483ed3079e2de6f83faafc5015b1f01c0
title: RegltCntntProcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-regltcntntprocdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-regltcntntprocdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93653996264c3d3ad8965572539b931cd0bac7df999bd091bc20d062a528e816
products:
  - Salesforce Platform
---
# RegltCntntProcDef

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

