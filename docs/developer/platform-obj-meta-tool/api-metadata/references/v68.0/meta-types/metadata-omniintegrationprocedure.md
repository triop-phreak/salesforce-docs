---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa4d022062a44b47b6e2beb132c8b9001b76ea9faf92f69bc060c1c4a37d8749
title: OmniIntegrationProcedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-omniintegrationprocedure.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-omniintegrationprocedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7af26a43aa078f71b053449df9b5e42786ec029c5c46ab83ed1deb2ee121cd71
products:
  - Salesforce Platform
---
# OmniIntegrationProcedure

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OmniIntegrationProcedure components are stored in the **omniIntegrationProcedures** directory. Files use the **.oip** file extension.

## Fields

### aiGeneratedDescription

- **Type:** string
- **Required:** No

### customHtmlTemplates

- **Type:** string
- **Required:** No

### customJavaScript

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### designerCustomizationType

- **Type:** string
- **Required:** No

### elementTypeComponentMapping

- **Type:** string
- **Required:** No

### embeddingPayload

- **Type:** string
- **Required:** No

### integrationProcedureInput

- **Type:** string
- **Required:** No

### integrationProcedureOutput

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isIntegProcdSignatureAvl

- **Type:** boolean
- **Required:** No

### isIntegrationProcedure

- **Type:** boolean
- **Required:** No

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### isMetadataCacheDisabled

- **Type:** boolean
- **Required:** No

### isOmniScriptEmbeddable

- **Type:** boolean
- **Required:** No

### isTestProcedure

- **Type:** boolean
- **Required:** No

### isWebCompEnabled

- **Type:** boolean
- **Required:** No

### language

- **Type:** string
- **Required:** Yes

### lastPreviewPage

- **Type:** string
- **Required:** No

### name

- **Type:** string
- **Required:** Yes

### nameSpace

- **Type:** string
- **Required:** No

### omniProcessElements

- **Type:** [OmniProcessElement[]](#omniprocesselement-type)
- **Required:** No

### omniProcessKey

- **Type:** string
- **Required:** No

### omniProcessType

- **Type:** OmniProcessType (enumeration of type string)
- **Required:** Yes

### overrideKey

- **Type:** string
- **Required:** No

### propertySetConfig

- **Type:** string
- **Required:** No

### requiredPermission

- **Type:** string
- **Required:** No

### responseCacheType

- **Type:** string
- **Required:** No

### subType

- **Type:** string
- **Required:** Yes

### type

- **Type:** string
- **Required:** Yes

### uniqueName

- **Type:** string
- **Required:** Yes

### versionNumber

- **Type:** double
- **Required:** Yes

### webComponentKey

- **Type:** string
- **Required:** No

## OmniProcessElement Type

### Fields

#### childElements

- **Type:** [OmniProcessElement[]](#omniprocesselement-type)
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### designerCustomizationType

- **Type:** string
- **Required:** No

#### discoveryFrameworkUsageType

- **Type:** string
- **Required:** No

#### embeddedOmniScriptKey

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### isOmniScriptEmbeddable

- **Type:** boolean
- **Required:** No

#### level

- **Type:** double
- **Required:** No

#### name

- **Type:** string
- **Required:** Yes

#### omniProcessVersionNumber

- **Type:** double
- **Required:** No

#### parentElementName

- **Type:** string
- **Required:** No

#### parentElementType

- **Type:** string
- **Required:** No

#### propertySetConfig

- **Type:** string
- **Required:** No

#### sequenceNumber

- **Type:** double
- **Required:** No

#### type

- **Type:** string
- **Required:** No

#### uniqueIndex

- **Type:** string
- **Required:** No

