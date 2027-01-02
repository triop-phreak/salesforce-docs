---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 427b48f12ca96300da92494ff0ab5511e7374380eb4f6de6181cca85d466c2a3
title: ConsentPreferenceFormDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-consentpreferenceformdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentpreferenceformdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37cc0fe995fc847908dfd3d446f2ee67d5d30b56c3064e92e2c24f01d98257e2
products:
  - Salesforce Platform
---

# ConsentPreferenceFormDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### allowedDomains

- **Type:** [ConsentPrefFormAllowedDmn[]](#consentprefformalloweddmn-type)
- **Required:** No

### country

- **Type:** string
- **Required:** No

### defaultVariant

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### formType

- **Type:** ConsentPreferenceFormType (enumeration of type string)
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### locale

- **Type:** string
- **Required:** No

### parentFormDef

- **Type:** string
- **Required:** No

### region

- **Type:** string
- **Required:** No

### relatedConsentTemplate

- **Type:** string
- **Required:** No

### versions

- **Type:** [ConsentPreferenceFormVer[]](#consentpreferenceformver-type)
- **Required:** No

## ConsentPrefCstmzFormDef Type

### Fields

#### captureContactPointType

- **Type:** ContactPointType
- **Required:** No

#### consentCaptureSource

- **Type:** string
- **Required:** No

#### effectiveToDate

- **Type:** date
- **Required:** No

#### effectiveToDateTime

- **Type:** dateTime
- **Required:** No

#### effectiveToType

- **Type:** PrefCenterFormEffectiveType (enumeration of type string)
- **Required:** No

#### effectiveToUnit

- **Type:** PrefCenterFormEffectiveUnit (enumeration of type string)
- **Required:** No

#### effectiveToValue

- **Type:** int
- **Required:** No

#### formDescription

- **Type:** string
- **Required:** No

#### formInputType

- **Type:** FormInputType (enumeration of type string)
- **Required:** No

#### formTitle

- **Type:** string
- **Required:** No

#### imageUrl

- **Type:** string
- **Required:** No

#### inputOptInLabel

- **Type:** string
- **Required:** No

#### inputOptOutLabel

- **Type:** string
- **Required:** No

#### isUnsubscribeRenderedTop

- **Type:** boolean
- **Required:** No

#### items

- **Type:** [ConsentPrefCstmzFormItem[]](#consentprefcstmzformitem-type)
- **Required:** No

#### recordNameValue

- **Type:** string
- **Required:** No

#### submitButtonLabel

- **Type:** string
- **Required:** No

#### unsubscribeActionType

- **Type:** UnsubscribeActionType (enumeration of type string)
- **Required:** No

#### unsubscribeInputType

- **Type:** UnsubscribeInputType (enumeration of type string)
- **Required:** No

#### unsubscribeSectionDescription

- **Type:** string
- **Required:** No

#### unsubscribeSectionSubmitLabel

- **Type:** string
- **Required:** No

#### unsubscribeSectionTitle

- **Type:** string
- **Required:** No

## ConsentPrefCstmzFormItem Type

### Fields

#### item

- **Type:** string
- **Required:** No

#### type

- **Type:** ConsentPrefCstmzFormItemType (enumeration of type string)
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

## ConsentPreferenceFormCmpnt Type

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No

#### configJson

- **Type:** string
- **Required:** No

#### formIdentifier

- **Type:** string
- **Required:** No

#### index

- **Type:** int
- **Required:** Yes

#### readOnly

- **Type:** boolean
- **Required:** No

#### title

- **Type:** string
- **Required:** No

#### type

- **Type:** ConsentPrefFormCmpntType (enumeration of type string)
- **Required:** Yes

## ConsentPreferenceFormSect Type

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No

#### components

- **Type:** [ConsentPreferenceFormCmpnt[]](#consentpreferenceformcmpnt-type)
- **Required:** No

#### displayText

- **Type:** string
- **Required:** Yes

#### index

- **Type:** int
- **Required:** Yes

## ConsentPreferenceFormVer Type

### Fields

#### active

- **Type:** boolean
- **Required:** No

#### apexFormHandler

- **Type:** string
- **Required:** No

#### customizations

- **Type:** [ConsentPrefCstmzFormDef[]](#consentprefcstmzformdef-type)
- **Required:** No

#### errorMessage

- **Type:** string
- **Required:** No

#### formSettings

- **Type:** string
- **Required:** No

#### permissionSet

- **Type:** string
- **Required:** No

#### sections

- **Type:** [ConsentPreferenceFormSect[]](#consentpreferenceformsect-type)
- **Required:** No

#### successMessage

- **Type:** string
- **Required:** No

#### version

- **Type:** int
- **Required:** Yes

## ConsentPrefFormAllowedDmn Type

### Fields

#### urlPattern

- **Type:** string
- **Required:** Yes

## ConsentPrefFormCmpntAttr Type

### Fields

#### attributeKey

- **Type:** string
- **Required:** Yes

#### attributeValue

- **Type:** string
- **Required:** Yes

