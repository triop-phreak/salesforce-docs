---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1650944ff60c124ded276566056ded9a604c0976ba1afd3608a03b7014a43a84
title: CareSystemFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-caresystemfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-caresystemfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81e964b9f63ebd549ec73bce6f0789263cd5fb4b161d29bda88c601e2b548afe
products:
  - Salesforce Platform
---

# CareSystemFieldMapping

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CareSystemFieldMapping components are stored in the **careSystemFieldMappings** directory. Files use the **.careSystemFieldMapping** file extension.

## Fields

### externalIdField

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### role

- **Type:** SourceSystemFieldRole (enumeration of type string)
- **Required:** Yes

### sourceSystem

- **Type:** string
- **Required:** No

### targetObject

- **Type:** string
- **Required:** No

