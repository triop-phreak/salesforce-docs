---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3443eb8a3320a3ccd6bedf4c2d4024824c3d3c8c6cfc84acc026c54aa53bfb33
title: IntegrationProcdDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-integrationprocddefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-integrationprocddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92c151cab40e988a4478b71d37daf6404d1b7b02f5157c184c9975a2a6b8c792
products:
  - Salesforce Platform
---

# IntegrationProcdDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### cleanResponseCacheType

- **Type:** CleanResponseCacheType
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### integProcdName

- **Type:** string
- **Required:** Yes

### integrationProcdDefElmnt

- **Type:** [IntegrationProcdDefElmnt[]](#integrationprocddefelmnt-type)
- **Required:** No

### integrationProcedureDefKey

- **Type:** string
- **Required:** No

### integrationProcedureInput

- **Type:** string
- **Required:** No

### integrationProcedureOutput

- **Type:** string
- **Required:** No

### integrationProcedureType

- **Type:** IntegrationProcedureType
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isIntegProcdSignatureAvl

- **Type:** boolean
- **Required:** No

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### isMetadataCacheDisabled

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### overrideKey

- **Type:** string
- **Required:** No

### propertySetConfig

- **Type:** [IntegrationProcedurePropertySetConfig](#integrationprocedurepropertysetconfig-type)
- **Required:** No

### propertySetConfigRaw

- **Type:** string
- **Required:** No

### references

- **Type:** string
- **Required:** No

### requiredPermission

- **Type:** string
- **Required:** No

### subType

- **Type:** string
- **Required:** Yes

### type

- **Type:** string
- **Required:** Yes

## IntegrationProcdDefElmnt Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### integProcdDefElmntName

- **Type:** string
- **Required:** Yes

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### level

- **Type:** double
- **Required:** No

#### parentElementName

- **Type:** string
- **Required:** No

#### parentElementType

- **Type:** IntegProcdElementType
- **Required:** No

#### propertySetConfig

- **Type:** [IntegrationProcedureElementPropertySetConfig](#integrationprocedureelementpropertysetconfig-type)
- **Required:** No

#### propertySetConfigRaw

- **Type:** string
- **Required:** No

#### sequenceNumber

- **Type:** double
- **Required:** No

#### type

- **Type:** IntegProcdElementType
- **Required:** Yes

## IntegrationProcedureElementPropertySetConfig Type

### Fields

#### actionMessage

- **Type:** string
- **Required:** No

#### additionalChainableResponse

- **Type:** string
- **Required:** No

#### additionalInput

- **Type:** string
- **Required:** No

#### additionalOutput

- **Type:** string
- **Required:** No

#### addToCacheConditionalFormula

- **Type:** string
- **Required:** No

#### assertConditionalFormula

- **Type:** string
- **Required:** No

#### assertFailureMessage

- **Type:** string
- **Required:** No

#### attachmentList

- **Type:** string
- **Required:** No

#### bundle

- **Type:** string
- **Required:** No

#### cacheBlockOutput

- **Type:** string
- **Required:** No

#### cacheKeys

- **Type:** string
- **Required:** No

#### cacheType

- **Type:** string
- **Required:** No

#### chainOnStep

- **Type:** boolean
- **Required:** No

#### communityId

- **Type:** string
- **Required:** No

#### contentVersionList

- **Type:** string
- **Required:** No

#### dataRaptorInputParameters

- **Type:** string
- **Required:** No

#### deleteSObject

- **Type:** string
- **Required:** No

#### disableChainable

- **Type:** boolean
- **Required:** No

#### disOnTplt

- **Type:** boolean
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### elementValueMap

- **Type:** string
- **Required:** No

#### emailInformation

- **Type:** string
- **Required:** No

#### emailTemplateInformation

- **Type:** string
- **Required:** No

#### executionConditionalFormula

- **Type:** string
- **Required:** No

#### failOnBlockError

- **Type:** boolean
- **Required:** No

#### failOnStepError

- **Type:** boolean
- **Required:** No

#### failureConditionalFormula

- **Type:** string
- **Required:** No

#### failureResponse

- **Type:** string
- **Required:** No

#### fileId

- **Type:** string
- **Required:** No

#### id

- **Type:** string
- **Required:** No

#### ignoreCache

- **Type:** boolean
- **Required:** No

#### ignoreCacheConditionalFormula

- **Type:** string
- **Required:** No

#### imageId

- **Type:** string
- **Required:** No

#### inputData

- **Type:** string
- **Required:** No

#### integrationProcedureKey

- **Type:** string
- **Required:** No

#### integrationProcedureRootConfig

- **Type:** [IntegrationProcedurePropertySetConfig](#integrationprocedurepropertysetconfig-type)
- **Required:** No

#### internalNotes

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### isIfElseBlock

- **Type:** boolean
- **Required:** No

#### loopList

- **Type:** string
- **Required:** No

#### loopOutput

- **Type:** string
- **Required:** No

#### markupType

- **Type:** string
- **Required:** No

#### mentionedUserId

- **Type:** string
- **Required:** No

#### namedCredential

- **Type:** string
- **Required:** No

#### orgWideEmailAddress

- **Type:** string
- **Required:** No

#### postActionLogging

- **Type:** string
- **Required:** No

#### preActionLogging

- **Type:** string
- **Required:** No

#### refreshCacheConditionalFormula

- **Type:** string
- **Required:** No

#### remoteClass

- **Type:** string
- **Required:** No

#### remoteMethod

- **Type:** string
- **Required:** No

#### remoteOptions

- **Type:** string
- **Required:** No

#### responseFormat

- **Type:** string
- **Required:** No

#### responseJSONNode

- **Type:** string
- **Required:** No

#### responseJSONPath

- **Type:** string
- **Required:** No

#### restMethod

- **Type:** string
- **Required:** No

#### restOptions

- **Type:** string
- **Required:** No

#### restPath

- **Type:** string
- **Required:** No

#### retryCount

- **Type:** string
- **Required:** No

#### returnFullDataJSON

- **Type:** boolean
- **Required:** No

#### returnOnlyAdditionalOutput

- **Type:** boolean
- **Required:** No

#### returnOnlyFailureResponse

- **Type:** boolean
- **Required:** No

#### sendJSONNode

- **Type:** string
- **Required:** No

#### sendJSONPath

- **Type:** string
- **Required:** No

#### sendOnlyAdditionalInput

- **Type:** boolean
- **Required:** No

#### subjectId

- **Type:** string
- **Required:** No

#### text

- **Type:** string
- **Required:** No

#### ttlMinutes

- **Type:** string
- **Required:** No

#### useFormulas

- **Type:** boolean
- **Required:** No

#### useTemplate

- **Type:** boolean
- **Required:** No

#### vlcResponseHeaders

- **Type:** string
- **Required:** No

## IntegrationProcedurePropertySetConfig Type

### Fields

#### additionalChainableResponse

- **Type:** string
- **Required:** No

#### autoSaveOnStepNext

- **Type:** boolean
- **Required:** No

#### chainableActualTimeLimit

- **Type:** int
- **Required:** No

#### chainableCpuLimit

- **Type:** int
- **Required:** No

#### chainableDMLRowsLimit

- **Type:** int
- **Required:** No

#### chainableDMLStatementsLimit

- **Type:** int
- **Required:** No

#### chainableHeapSizeLimit

- **Type:** int
- **Required:** No

#### chainableQueriesLimit

- **Type:** int
- **Required:** No

#### chainableQueryRowsLimit

- **Type:** int
- **Required:** No

#### chainableSoslQueriesLimit

- **Type:** int
- **Required:** No

#### columnsPropertyMap

- **Type:** string
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### disableDefinitionCache

- **Type:** boolean
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### includeAllActionsInResponse

- **Type:** boolean
- **Required:** No

#### integrationProcedureInput

- **Type:** string
- **Required:** No

#### integrationProcedureOutput

- **Type:** string
- **Required:** No

#### isIntegProcdSignatureAvl

- **Type:** string
- **Required:** No

#### labelPlural

- **Type:** string
- **Required:** No

#### labelSingular

- **Type:** string
- **Required:** No

#### linkToExternalObject

- **Type:** string
- **Required:** No

#### mockResponseMap

- **Type:** string
- **Required:** No

#### nameColumn

- **Type:** string
- **Required:** No

#### omniProcessId

- **Type:** string
- **Required:** No

#### persistentComponent

- **Type:** boolean
- **Required:** No

#### queueableChainableCpuLimit

- **Type:** int
- **Required:** No

#### queueableChainableHeapSizeLimit

- **Type:** int
- **Required:** No

#### queueableChainableQueriesLimit

- **Type:** int
- **Required:** No

#### relationshipFieldsMap

- **Type:** string
- **Required:** No

#### requiredPermission

- **Type:** string
- **Required:** No

#### rollbackOnError

- **Type:** boolean
- **Required:** No

#### trackingCustomData

- **Type:** string
- **Required:** No

#### transientValues

- **Type:** string
- **Required:** No

#### ttlMinutes

- **Type:** int
- **Required:** No

