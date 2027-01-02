---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 655115e82f6c08a5f57d43ffa2dce712c2601a0f1afcca8f490f4ea2235ff03b
title: ScopedAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-scopedaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-scopedaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bb352aa0c9d29eb8c272ec645062237d756495068a506301b83987116a2829e
products:
  - Salesforce Platform
---
# ScopedAccess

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

### scopedAccessRules

- **Type:** [ScopedAccessRule[]](#scopedaccessrule-type)
- **Required:** No

## ScopedAccessRule Type

### Fields

#### action

- **Type:** string
- **Required:** Yes

#### component

- **Type:** string
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### effect

- **Type:** string
- **Required:** Yes

#### resource

- **Type:** string
- **Required:** Yes

