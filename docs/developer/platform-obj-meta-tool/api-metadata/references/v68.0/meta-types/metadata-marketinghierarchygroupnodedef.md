---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 544c78db89bedf5d84fbae91be8b7d130a62e5e8149f6b60db24921f021a0c62
title: MarketingHierarchyGroupNodeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-marketinghierarchygroupnodedef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketinghierarchygroupnodedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e698c86c14e30dbc0b49aa5152e0c64b73b405838adb3fd34714d94bcc20323
products:
  - Salesforce Platform
---
# MarketingHierarchyGroupNodeDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### marketingHierGroupDef

- **Type:** string
- **Required:** Yes

### marketingHierNodeDef

- **Type:** string
- **Required:** Yes

### parentRules

- **Type:** [MktHierGrpNodeRuleDef[]](#mkthiergrpnoderuledef-type)
- **Required:** No

## MktHierGrpNodeRuleDef Type

### Fields

#### eligibleParentHierGrpNd

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### relatedHierGroupNode

- **Type:** string
- **Required:** Yes

#### validationErrorMessage

- **Type:** string
- **Required:** No

