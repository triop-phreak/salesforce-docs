---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb4fd32483d8edd177c0c4b39117632855b74bc6373a5d8d3aa432a884220209
title: FlexcardDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-flexcarddefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flexcarddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 513f2dbe154cf30d66059ad4cde7213501d880d10f88ebb4894d4da875ebaf11
products:
  - Salesforce Platform
---

# FlexcardDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### authorName

- **Type:** string
- **Required:** Yes

### clonedFromFlexcardKey

- **Type:** string
- **Required:** No

### dataSourceConfiguration

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### flexcardKey

- **Type:** string
- **Required:** No

### flexcardType

- **Type:** FlexcardType (enumeration of type string)
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### isTrackingEnabled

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

- **Type:** [FlexcardPropertySetConfig](#flexcardpropertysetconfig-type)
- **Required:** No

### propertySetConfigRaw

- **Type:** string
- **Required:** No

### references

- **Type:** string
- **Required:** No

### sampleDataSourceResponse

- **Type:** string
- **Required:** No

### stylingConfiguration

- **Type:** string
- **Required:** No

## FlexcardPropertySetConfig Type

### Fields

#### accessibilityToggle

- **Type:** boolean
- **Required:** No

#### dataSource

- **Type:** string
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### enableLwc

- **Type:** boolean
- **Required:** No

#### integrationProcedureRootConfig

- **Type:** [IntegrationProcedurePropertySetConfig](#integrationprocedurepropertysetconfig-type)
- **Required:** No

#### isFlex

- **Type:** boolean
- **Required:** No

#### omniScriptRootConfig

- **Type:** [OmniScriptPropertySetConfig](#omniscriptpropertysetconfig-type)
- **Required:** No

#### selectableMode

- **Type:** string
- **Required:** No

#### states

- **Type:** [FlexcardStatePropertySetConfig[]](#flexcardstatepropertysetconfig-type)
- **Required:** No

#### theme

- **Type:** string
- **Required:** No

#### title

- **Type:** string
- **Required:** No

#### xmlObject

- **Type:** string
- **Required:** No

## FlexcardStatePropertySetConfig Type

### Fields

#### actions

- **Type:** string
- **Required:** No

#### blankCardState

- **Type:** boolean
- **Required:** No

#### childCards

- **Type:** string
- **Required:** No

#### components

- **Type:** string
- **Required:** No

#### conditions

- **Type:** string
- **Required:** No

#### definedActions

- **Type:** string
- **Required:** No

#### documents

- **Type:** string
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### fields

- **Type:** string
- **Required:** No

#### isSmartAction

- **Type:** boolean
- **Required:** No

#### name

- **Type:** string
- **Required:** No

#### omniscripts

- **Type:** string
- **Required:** No

#### smartAction

- **Type:** string
- **Required:** No

#### styleObject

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

## OmniScriptPropertySetConfig Type

### Fields

#### accessibilityToggle

- **Type:** boolean
- **Required:** No

#### allowCancel

- **Type:** boolean
- **Required:** No

#### allowSaveChanges

- **Type:** boolean
- **Required:** No

#### allowSaveForLater

- **Type:** boolean
- **Required:** No

#### autoFocus

- **Type:** boolean
- **Required:** No

#### autoSaveChanges

- **Type:** boolean
- **Required:** No

#### autoSaveOnStepNext

- **Type:** boolean
- **Required:** No

#### bulk

- **Type:** boolean
- **Required:** No

#### cancelRedirectPageName

- **Type:** string
- **Required:** No

#### cancelRedirectTemplateUrl

- **Type:** string
- **Required:** No

#### cancelSource

- **Type:** string
- **Required:** No

#### cancelType

- **Type:** string
- **Required:** No

#### consoleTabIcon

- **Type:** string
- **Required:** No

#### consoleTabLabel

- **Type:** string
- **Required:** No

#### consoleTabTitle

- **Type:** string
- **Required:** No

#### currencyCode

- **Type:** string
- **Required:** No

#### currentLanguage

- **Type:** string
- **Required:** No

#### disableUnloadWarn

- **Type:** boolean
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### elementTypeToHTMLTemplateMapping

- **Type:** string
- **Required:** No

#### enableKnowledge

- **Type:** boolean
- **Required:** No

#### errorMessage

- **Type:** string
- **Required:** No

#### hideStepChart

- **Type:** boolean
- **Required:** No

#### knowledgeArticleTypeQueryFieldsMap

- **Type:** string
- **Required:** No

#### lkObjName

- **Type:** string
- **Required:** No

#### mergeSavedData

- **Type:** boolean
- **Required:** No

#### message

- **Type:** string
- **Required:** No

#### persistentComponent

- **Type:** string
- **Required:** No

#### pubsub

- **Type:** boolean
- **Required:** No

#### rtpSeed

- **Type:** boolean
- **Required:** No

#### saveContentEncoded

- **Type:** boolean
- **Required:** No

#### saveExpireInDays

- **Type:** int
- **Required:** No

#### saveForLaterRedirectPageName

- **Type:** string
- **Required:** No

#### saveForLaterRedirectTemplateUrl

- **Type:** string
- **Required:** No

#### saveNameTemplate

- **Type:** string
- **Required:** No

#### saveObjectId

- **Type:** string
- **Required:** No

#### saveURLPatterns

- **Type:** string
- **Required:** No

#### scrollBehavior

- **Type:** string
- **Required:** No

#### seedDataJSON

- **Type:** string
- **Required:** No

#### showInputWidth

- **Type:** boolean
- **Required:** No

#### ssm

- **Type:** boolean
- **Required:** No

#### stepChartPlacement

- **Type:** string
- **Required:** No

#### stylesheet

- **Type:** string
- **Required:** No

#### timeTracking

- **Type:** boolean
- **Required:** No

#### trackingCustomData

- **Type:** string
- **Required:** No

#### visualforcePagesAvailableInPreview

- **Type:** string
- **Required:** No

#### wpm

- **Type:** boolean
- **Required:** No

