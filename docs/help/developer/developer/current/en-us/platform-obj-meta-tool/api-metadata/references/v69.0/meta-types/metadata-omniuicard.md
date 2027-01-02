---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dbd829052f4aebb58e8ed5018bf77b310056e832c72dbdaaef274049b487866
title: OmniUiCard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-omniuicard.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-omniuicard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ac80123e1f1700ccc77beed449b7490018b4b2051fb46623c353c2a3af6bd9
products:
  - Salesforce Platform
---
# OmniUiCard

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OmniUiCard components are stored in the **omniUiCard** directory. Files use the **.ouc** file extension.

## Fields

### aiGeneratedDescription

- **Type:** string
- **Required:** No

### authorName

- **Type:** string
- **Required:** Yes

### clonedFromOmniUiCardKey

- **Type:** string
- **Required:** No

### dataSourceConfig

- **Type:** string
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### embeddingPayload

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### name

- **Type:** string
- **Required:** Yes

### omniUiCardType

- **Type:** OmniUiCardType (enumeration of type string)
- **Required:** Yes

### overrideKey

- **Type:** string
- **Required:** No

### propertySetConfig

- **Type:** string
- **Required:** Yes

### sampleDataSourceResponse

- **Type:** string
- **Required:** No

### stylingConfiguration

- **Type:** string
- **Required:** No

### versionNumber

- **Type:** string
- **Required:** Yes

