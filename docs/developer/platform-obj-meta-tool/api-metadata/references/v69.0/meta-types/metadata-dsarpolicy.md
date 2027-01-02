---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b75c12387977b2775ed2d11966c3c897c918392565c715b38b058f4249d0257
title: DsarPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dsarpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dsarpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 009f659da9b5a6bf91d4fa2253f170f89caca2b6436749fe1b132d6be11df174
products:
  - Salesforce Platform
---

# DsarPolicy

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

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

### paths

- **Type:** [DsarPolicyPath[]](#dsarpolicypath-type)
- **Required:** No

## DsarPolicyField Type

### Fields

#### fieldApiName

- **Type:** string
- **Required:** Yes

#### fieldLabel

- **Type:** string
- **Required:** No

## DsarPolicyPath Type

### Fields

#### fields

- **Type:** [DsarPolicyField[]](#dsarpolicyfield-type)
- **Required:** No

#### isChild

- **Type:** boolean
- **Required:** No

#### keyField

- **Type:** string
- **Required:** No

#### objectRef

- **Type:** string
- **Required:** Yes

#### paths

- **Type:** [DsarPolicyPath[]](#dsarpolicypath-type)
- **Required:** No

