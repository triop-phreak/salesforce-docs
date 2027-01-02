---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 094eb0f1061ee2679bc13dc5c6fcc458cca55f896f54632ed73ab1cfa29475f3
title: OmniScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-omniscript.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-omniscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b133b556c6878094d9ace69690169d496e5dcbc4f769cf20cbb7e891cae6d37
products:
  - Salesforce Platform
---
# OmniScript

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OmniScript components are stored in the **omniScripts** directory. Files use the **.os** file extension.

## Fields

### aiGeneratedDescription

- **Type:** string
- **Required:** No

### assessmentDefinitionMetadata

- **Type:** [AssessmentDefinitionMetadata[]](#assessmentdefinitionmetadata-type)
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

### discoveryFrameworkUsageType

- **Type:** string
- **Required:** No

### elementTypeComponentMapping

- **Type:** string
- **Required:** No

### embeddingPayload

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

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

### omniAssessmentTasks

- **Type:** [OmniAssessmentTaskMetadata[]](#omniassessmenttaskmetadata-type)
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

## AssessmentDefinitionMetadata Type

### Fields

#### approvalDateTime

- **Type:** dateTime
- **Required:** No

#### displayType

- **Type:** string
- **Required:** No

#### effectiveFromDate

- **Type:** dateTime
- **Required:** No

#### effectiveToDate

- **Type:** dateTime
- **Required:** No

#### lastRevisedDateTime

- **Type:** dateTime
- **Required:** No

#### performerType

- **Type:** string
- **Required:** No

#### purpose

- **Type:** string
- **Required:** No

## OmniAssessmentTaskMetadata Type

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### status

- **Type:** string
- **Required:** Yes

#### uniqueName

- **Type:** string
- **Required:** Yes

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

