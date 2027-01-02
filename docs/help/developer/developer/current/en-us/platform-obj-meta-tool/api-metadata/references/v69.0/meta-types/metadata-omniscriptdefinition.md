---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dc9e0c45281a7f53ab9329a390e6589cd66015b3e029cce2cfbe3997ec99f5d
title: OmniscriptDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-omniscriptdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-omniscriptdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7c4d03e984ec16aba3ffd7b00d2da88e4111f71511cdb4196ea6f65093e0622
products:
  - Salesforce Platform
---
# OmniscriptDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### designerCustomizationType

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isManagedUsingStdDesigner

- **Type:** boolean
- **Required:** No

### isOmniscriptReusable

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### omniscriptDefinitionElement

- **Type:** [OmniscriptDefinitionElement[]](#omniscriptdefinitionelement-type)
- **Required:** No

### omniscriptLanguage

- **Type:** string
- **Required:** No

### omniscriptName

- **Type:** string
- **Required:** No

### overrideKey

- **Type:** string
- **Required:** No

### propertySetConfig

- **Type:** [OmniScriptPropertySetConfig](#omniscriptpropertysetconfig-type)
- **Required:** No

### references

- **Type:** string
- **Required:** No

### subType

- **Type:** string
- **Required:** No

### type

- **Type:** string
- **Required:** No

### usageType

- **Type:** OmniscriptUsageType (enumeration of type string)
- **Required:** No

## OmniscriptDefinitionElement Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### designerCustomizationType

- **Type:** string
- **Required:** No

#### embeddedOmniscriptKey

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### isOmniscriptReusable

- **Type:** boolean
- **Required:** No

#### level

- **Type:** double
- **Required:** No

#### omniScriptDefElementName

- **Type:** string
- **Required:** Yes

#### parentElementName

- **Type:** string
- **Required:** No

#### parentElementType

- **Type:** OmniscriptElementType (enumeration of type string)
- **Required:** No

#### propertySetConfig

- **Type:** [OmniScriptElementPropertySetConfig](#omniscriptelementpropertysetconfig-type)
- **Required:** No

#### propertySetConfigRaw

- **Type:** string
- **Required:** No

#### sequenceNumber

- **Type:** double
- **Required:** No

#### type

- **Type:** OmniscriptElementType (enumeration of type string)
- **Required:** Yes

## OmniScriptElementPropertySetConfig Type

### Fields

#### accessibleInFutureSteps

- **Type:** boolean
- **Required:** No

#### allOrNone

- **Type:** boolean
- **Required:** No

#### allowClear

- **Type:** boolean
- **Required:** No

#### allowDelete

- **Type:** boolean
- **Required:** No

#### allowEdit

- **Type:** boolean
- **Required:** No

#### allowNegative

- **Type:** boolean
- **Required:** No

#### allowNew

- **Type:** boolean
- **Required:** No

#### allowSaveChanges

- **Type:** boolean
- **Required:** No

#### allowSaveForLater

- **Type:** boolean
- **Required:** No

#### applyIfError

- **Type:** boolean
- **Required:** No

#### ariaLevel

- **Type:** int
- **Required:** No

#### attachmentList

- **Type:** string
- **Required:** No

#### attachmentName

- **Type:** string
- **Required:** No

#### attachmentParentId

- **Type:** string
- **Required:** No

#### autoSaveChanges

- **Type:** boolean
- **Required:** No

#### autoSaveLabel

- **Type:** string
- **Required:** No

#### BStandalone

- **Type:** boolean
- **Required:** No

#### bundle

- **Type:** string
- **Required:** No

#### businessCategory

- **Type:** string
- **Required:** No

#### businessEvent

- **Type:** string
- **Required:** No

#### callFrequency

- **Type:** int
- **Required:** No

#### cancelLabel

- **Type:** string
- **Required:** No

#### cancelMessage

- **Type:** string
- **Required:** No

#### chartLabel

- **Type:** string
- **Required:** No

#### checkLabel

- **Type:** string
- **Required:** No

#### clearValue

- **Type:** boolean
- **Required:** No

#### collapse

- **Type:** boolean
- **Required:** No

#### completeLabel

- **Type:** string
- **Required:** No

#### completeMessage

- **Type:** string
- **Required:** No

#### conditionType

- **Type:** string
- **Required:** No

#### configurationErrorMessage

- **Type:** string
- **Required:** No

#### confirm

- **Type:** boolean
- **Required:** No

#### confirmationOnDelete

- **Type:** boolean
- **Required:** No

#### contentParentId

- **Type:** string
- **Required:** No

#### contentVersionList

- **Type:** string
- **Required:** No

#### controllingField

- **Type:** string
- **Required:** No

#### controlWidth

- **Type:** int
- **Required:** No

#### customAttributes

- **Type:** string
- **Required:** No

#### dataJSON

- **Type:** boolean
- **Required:** No

#### dataJsonPath

- **Type:** string
- **Required:** No

#### dataProcessorFunction

- **Type:** string
- **Required:** No

#### dataRaptorInputParameters

- **Type:** string
- **Required:** No

#### dataSource

- **Type:** string
- **Required:** No

#### dataType

- **Type:** string
- **Required:** No

#### dateFormat

- **Type:** string
- **Required:** No

#### dateTimeFormat

- **Type:** string
- **Required:** No

#### dateType

- **Type:** string
- **Required:** No

#### debounceValue

- **Type:** int
- **Required:** No

#### defaultMatrixResult

- **Type:** string
- **Required:** No

#### defaultValue

- **Type:** string
- **Required:** No

#### deleteFailedMessage

- **Type:** string
- **Required:** No

#### deleteLabel

- **Type:** string
- **Required:** No

#### deleteSObject

- **Type:** string
- **Required:** No

#### disableDataFilter

- **Type:** boolean
- **Required:** No

#### disOnTplt

- **Type:** boolean
- **Required:** No

#### displayCurrencyCode

- **Type:** boolean
- **Required:** No

#### displayHeight

- **Type:** int
- **Required:** No

#### displayWidth

- **Type:** int
- **Required:** No

#### docList

- **Type:** string
- **Required:** No

#### docuSignReturnUrl

- **Type:** string
- **Required:** No

#### docuSignTemplatesGroup

- **Type:** string
- **Required:** No

#### docuSignTemplatesGroupSig

- **Type:** string
- **Required:** No

#### dynamicProperties

- **Type:** string
- **Required:** No

#### editLabel

- **Type:** string
- **Required:** No

#### editMode

- **Type:** boolean
- **Required:** No

#### elementErrorMap

- **Type:** string
- **Required:** No

#### elementName

- **Type:** string
- **Required:** No

#### elementValueMap

- **Type:** string
- **Required:** No

#### emailBody

- **Type:** string
- **Required:** No

#### emailInformation

- **Type:** string
- **Required:** No

#### emailSubject

- **Type:** string
- **Required:** No

#### emailTemplateInformation

- **Type:** string
- **Required:** No

#### enableActionMessage

- **Type:** boolean
- **Required:** No

#### enableCaption

- **Type:** boolean
- **Required:** No

#### enableDefaultAbort

- **Type:** boolean
- **Required:** No

#### enableGoogleMapsAutocomplete

- **Type:** boolean
- **Required:** No

#### enableLookup

- **Type:** boolean
- **Required:** No

#### entityIsDeletedMessage

- **Type:** string
- **Required:** No

#### errorMessage

- **Type:** string
- **Required:** No

#### expression

- **Type:** string
- **Required:** No

#### extraPayload

- **Type:** string
- **Required:** No

#### failureAbortLabel

- **Type:** string
- **Required:** No

#### failureAbortMessage

- **Type:** string
- **Required:** No

#### failureGoBackLabel

- **Type:** string
- **Required:** No

#### failureNextLabel

- **Type:** string
- **Required:** No

#### fileAttachments

- **Type:** string
- **Required:** No

#### googleAddressCountry

- **Type:** string
- **Required:** No

#### googleMapsAPIKey

- **Type:** string
- **Required:** No

#### googleTransformation

- **Type:** string
- **Required:** No

#### headingLevel

- **Type:** int
- **Required:** No

#### help

- **Type:** boolean
- **Required:** No

#### helpText

- **Type:** string
- **Required:** No

#### hide

- **Type:** boolean
- **Required:** No

#### hideEditButton

- **Type:** boolean
- **Required:** No

#### hideGroupSep

- **Type:** boolean
- **Required:** No

#### hideLabel

- **Type:** boolean
- **Required:** No

#### hideMap

- **Type:** boolean
- **Required:** No

#### horizontalMode

- **Type:** boolean
- **Required:** No

#### htmlTemplateId

- **Type:** string
- **Required:** No

#### iconName

- **Type:** string
- **Required:** No

#### iconPosition

- **Type:** string
- **Required:** No

#### iconVariant

- **Type:** string
- **Required:** No

#### ignoreCache

- **Type:** boolean
- **Required:** No

#### imageCountInRow

- **Type:** int
- **Required:** No

#### inProgressMessage

- **Type:** string
- **Required:** No

#### inputWidth

- **Type:** int
- **Required:** No

#### instruction

- **Type:** string
- **Required:** No

#### instructionKey

- **Type:** string
- **Required:** No

#### integrationProcedureKey

- **Type:** string
- **Required:** No

#### invalidIdMessage

- **Type:** string
- **Required:** No

#### invokeMode

- **Type:** string
- **Required:** No

#### knowledgeOptions

- **Type:** string
- **Required:** No

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### loginAction

- **Type:** string
- **Required:** No

#### lwcComponentOverride

- **Type:** string
- **Required:** No

#### lwcName

- **Type:** string
- **Required:** No

#### mask

- **Type:** string
- **Required:** No

#### matrixInputParameters

- **Type:** string
- **Required:** No

#### max

- **Type:** string
- **Required:** No

#### maxDate

- **Type:** string
- **Required:** No

#### maxDisplay

- **Type:** int
- **Required:** No

#### maxLength

- **Type:** int
- **Required:** No

#### maxTime

- **Type:** string
- **Required:** No

#### message

- **Type:** string
- **Required:** No

#### messages

- **Type:** string
- **Required:** No

#### min

- **Type:** string
- **Required:** No

#### minDate

- **Type:** string
- **Required:** No

#### minLength

- **Type:** int
- **Required:** No

#### minTime

- **Type:** string
- **Required:** No

#### mode

- **Type:** string
- **Required:** No

#### modelDateFormat

- **Type:** string
- **Required:** No

#### modelTimeFormat

- **Type:** string
- **Required:** No

#### multiple

- **Type:** boolean
- **Required:** No

#### namedCredential

- **Type:** string
- **Required:** No

#### newItemLabel

- **Type:** string
- **Required:** No

#### newLabel

- **Type:** string
- **Required:** No

#### nextLabel

- **Type:** string
- **Required:** No

#### nextWidth

- **Type:** int
- **Required:** No

#### objectAction

- **Type:** string
- **Required:** No

#### omniScriptRootConfig

- **Type:** [OmniScriptPropertySetConfig](#omniscriptpropertysetconfig-type)
- **Required:** No

#### optionHeight

- **Type:** int
- **Required:** No

#### options

- **Type:** string
- **Required:** No

#### optionSource

- **Type:** string
- **Required:** No

#### optionWidth

- **Type:** int
- **Required:** No

#### orgWideEmailAddress

- **Type:** string
- **Required:** No

#### padding

- **Type:** int
- **Required:** No

#### pattern

- **Type:** string
- **Required:** No

#### placeholder

- **Type:** string
- **Required:** No

#### postMessage

- **Type:** string
- **Required:** No

#### postTransformBundle

- **Type:** string
- **Required:** No

#### preTransformBundle

- **Type:** string
- **Required:** No

#### previousLabel

- **Type:** string
- **Required:** No

#### previousWidth

- **Type:** int
- **Required:** No

#### ptrnErrText

- **Type:** string
- **Required:** No

#### pubsub

- **Type:** boolean
- **Required:** No

#### radioLabels

- **Type:** string
- **Required:** No

#### radioLabelsWidth

- **Type:** int
- **Required:** No

#### rangeHigh

- **Type:** int
- **Required:** No

#### rangeLow

- **Type:** int
- **Required:** No

#### readOnly

- **Type:** boolean
- **Required:** No

#### recordAction

- **Type:** string
- **Required:** No

#### redirectNextLabel

- **Type:** string
- **Required:** No

#### redirectNextWidth

- **Type:** int
- **Required:** No

#### redirectPageName

- **Type:** string
- **Required:** No

#### redirectPreviousLabel

- **Type:** string
- **Required:** No

#### redirectPreviousWidth

- **Type:** int
- **Required:** No

#### redirectTemplateUrl

- **Type:** string
- **Required:** No

#### remoteClass

- **Type:** string
- **Required:** No

#### remoteConfirmMsg

- **Type:** string
- **Required:** No

#### remoteMethod

- **Type:** string
- **Required:** No

#### remoteOptions

- **Type:** string
- **Required:** No

#### remoteTimeout

- **Type:** int
- **Required:** No

#### repeat

- **Type:** boolean
- **Required:** No

#### repeatClone

- **Type:** boolean
- **Required:** No

#### repeatLimit

- **Type:** int
- **Required:** No

#### replace

- **Type:** boolean
- **Required:** No

#### required

- **Type:** boolean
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

#### restoreDefaultValuesOnCancel

- **Type:** boolean
- **Required:** No

#### restPath

- **Type:** string
- **Required:** No

#### sanitize

- **Type:** boolean
- **Required:** No

#### saveChangesLabel

- **Type:** string
- **Required:** No

#### saveLabel

- **Type:** string
- **Required:** No

#### saveMessage

- **Type:** string
- **Required:** No

#### selectCheckBox

- **Type:** string
- **Required:** No

#### selectMode

- **Type:** string
- **Required:** No

#### selectSobject

- **Type:** string
- **Required:** No

#### sendJSONNode

- **Type:** string
- **Required:** No

#### sendJSONPath

- **Type:** string
- **Required:** No

#### show

- **Type:** string
- **Required:** No

#### showInputWidth

- **Type:** boolean
- **Required:** No

#### showPersistentComponent

- **Type:** string
- **Required:** No

#### showPopup

- **Type:** boolean
- **Required:** No

#### signerInformation

- **Type:** string
- **Required:** No

#### sobjectMapping

- **Type:** string
- **Required:** No

#### ssm

- **Type:** boolean
- **Required:** No

#### staticDocList

- **Type:** string
- **Required:** No

#### step

- **Type:** int
- **Required:** No

#### subLabel

- **Type:** string
- **Required:** No

#### sumElement

- **Type:** string
- **Required:** No

#### svgIcon

- **Type:** string
- **Required:** No

#### svgSprite

- **Type:** string
- **Required:** No

#### targetFilter

- **Type:** string
- **Required:** No

#### targetId

- **Type:** string
- **Required:** No

#### targetLWCLayout

- **Type:** string
- **Required:** No

#### targetType

- **Type:** string
- **Required:** No

#### templateName

- **Type:** string
- **Required:** No

#### text

- **Type:** string
- **Required:** No

#### textKey

- **Type:** string
- **Required:** No

#### timeFormat

- **Type:** string
- **Required:** No

#### timeInterval

- **Type:** int
- **Required:** No

#### timeType

- **Type:** string
- **Required:** No

#### timezone

- **Type:** string
- **Required:** No

#### type

- **Type:** string
- **Required:** No

#### typeAheadKey

- **Type:** string
- **Required:** No

#### uploadContDoc

- **Type:** boolean
- **Required:** No

#### useContinuation

- **Type:** boolean
- **Required:** No

#### useDataJson

- **Type:** boolean
- **Required:** No

#### useTemplate

- **Type:** boolean
- **Required:** No

#### validateExpression

- **Type:** string
- **Required:** No

#### validationRequired

- **Type:** string
- **Required:** No

#### valueSvgMap

- **Type:** string
- **Required:** No

#### variant

- **Type:** string
- **Required:** No

#### wpm

- **Type:** boolean
- **Required:** No

#### xmlPostTransformBundle

- **Type:** string
- **Required:** No

#### xmlPreTransformBundle

- **Type:** string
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

