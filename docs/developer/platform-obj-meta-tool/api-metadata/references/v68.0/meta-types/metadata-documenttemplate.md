---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e902a16cc6c5b9575e4d2c11f1dbe78a8a97bd18424de2320d71f8e14ca61d0
title: DocumentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-documenttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ad8eebeb0188a08efba357e961ab70583961e7283d4b0f9c87a8d252a6b7a9b
products:
  - Salesforce Platform
---
# DocumentTemplate

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

DocumentTemplate components are stored in the **documentTemplates** directory. Files use the **.dt** file extension.

## Fields

### contextDefinitionName

- **Type:** string
- **Required:** No

### contextFilterName

- **Type:** string
- **Required:** No

### contextMappingName

- **Type:** string
- **Required:** No

### contextTransformationName

- **Type:** string
- **Required:** No

### customClassName

- **Type:** string
- **Required:** No

### defaultFontStyle

- **Type:** string
- **Required:** No

### docTempTokens

- **Type:** string
- **Required:** No

### documentConversionResourceName

- **Type:** string
- **Required:** No

### documentGenerationMechanism

- **Type:** DocumentGenerationMechanism (enumeration of type string)
- **Required:** No

### extractOmniDataTransformName

- **Type:** string
- **Required:** No

### fileExtension

- **Type:** string
- **Required:** No

### hasBatchableSection

- **Type:** boolean
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isSectionProcessed

- **Type:** boolean
- **Required:** No

### lastEmbeddedTmplSectionKey

- **Type:** string
- **Required:** No

### mapperOmniDataTransformName

- **Type:** string
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### name

- **Type:** string
- **Required:** No

### namespace

- **Type:** string
- **Required:** No

### sectionHeaderFontStyle

- **Type:** string
- **Required:** No

### sectionHeaderFontStyleValue

- **Type:** string
- **Required:** No

### shouldDisplayUnmappedToken

- **Type:** boolean
- **Required:** No

### shouldExtractEmbeddedTmplToken

- **Type:** boolean
- **Required:** No

### status

- **Type:** DocumentTemplateStatus (enumeration of type string)
- **Required:** No

### targetTokenItemObject

- **Type:** TargetTokenItemObject (enumeration of type string)
- **Required:** No

### targetTokenObject

- **Type:** TargetTokenObject (enumeration of type string)
- **Required:** No

### tokenList

- **Type:** string
- **Required:** No

### tokenMappingMethodType

- **Type:** TokenMappingMethodType (enumeration of type string)
- **Required:** No

### tokenMappingType

- **Type:** TokenMappingType (enumeration of type string)
- **Required:** Yes

### type

- **Type:** DocumentTemplateType (enumeration of type string)
- **Required:** Yes

### uniqueName

- **Type:** string
- **Required:** No

### usageType

- **Type:** DocumentTemplateUsageType (enumeration of type string)
- **Required:** No

### versionNumber

- **Type:** string
- **Required:** No

### xmlRelationshipMetadata

- **Type:** string
- **Required:** No

