---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 988f9b395f6e30fff1f857b8c21ef7a598536bba1b8844928c85a76b616a3670
title: ConsentPreferenceFormVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consentpreferenceformver.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentpreferenceformver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19dbb472a9abe648b223ece5475660eacf91a5d4d4e00daab90a360f8ec8528c
products:
  - Salesforce Platform
---
# ConsentPreferenceFormVer

Represents a version of a consent preference form, including its active status, version number, Apex form handler, customizations, form settings, permission set, sections, and success and error messages.

## Fields

### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this version of the consent preference form is active.

### apexFormHandler

- **Type:** string
- **Required:** No
- **Description:** The name of the Apex class that handles this consent preference form version.

### customizations

- **Type:** [ConsentPrefCstmzFormDef[]](#consentprefcstmzformdef-type)
- **Required:** No
- **Description:** One or more ConsentPrefCstmzFormDef entries that define custom configurations for this consent preference form version.

### errorMessage

- **Type:** string
- **Required:** No
- **Description:** The message displayed when an error occurs during form submission for this consent preference form version.

### formSettings

- **Type:** string
- **Required:** No
- **Description:** A string that specifies configuration settings for this consent preference form version.

### permissionSet

- **Type:** string
- **Required:** No
- **Description:** The name of the permission set associated with this consent preference form version.

### sections

- **Type:** [ConsentPreferenceFormSect[]](#consentpreferenceformsect-type)
- **Required:** No
- **Description:** One or more ConsentPreferenceFormSect entries that define the sections of this consent preference form version.

### successMessage

- **Type:** string
- **Required:** No
- **Description:** The message displayed after a successful submission of this consent preference form version.

### version

- **Type:** int
- **Required:** Yes
- **Description:** The version number of this consent preference form.

## ConsentPrefCstmzFormDef Type

Represents a customizable definition for a consent preference form, including the form title, description, input types, opt-in and opt-out labels, unsubscribe section settings, effective date parameters, and contact point.

### Fields

#### captureContactPointType

- **Type:** ContactPointType
- **Required:** No
- **Description:** The ContactPointType for which consent is captured on this form.

#### consentCaptureSource

- **Type:** string
- **Required:** No
- **Description:** The source from which consent is captured when this form is submitted.

#### effectiveToDate

- **Type:** date
- **Required:** No
- **Description:** The date on which consent captured by this form expires, used when the effective-to type is a date.

#### effectiveToDateTime

- **Type:** dateTime
- **Required:** No
- **Description:** The date and time at which consent captured by this form expires, used when the effective-to type is a date-time.

#### effectiveToType

- **Type:** PrefCenterFormEffectiveType (enumeration of type string)
- **Required:** No
- **Description:** The method that determines when consent captured by this form expires, represented by a PrefCenterFormEffectiveType value.

#### effectiveToUnit

- **Type:** PrefCenterFormEffectiveUnit (enumeration of type string)
- **Required:** No
- **Description:** The unit of time, used with effectiveToValue, that defines a relative expiration period for consent captured by this form.

#### effectiveToValue

- **Type:** int
- **Required:** No
- **Description:** The number of time units, used with effectiveToUnit, that defines the relative expiration period for consent captured by this form.

#### formDescription

- **Type:** string
- **Required:** No
- **Description:** The descriptive text displayed on the consent preference form.

#### formInputType

- **Type:** FormInputType (enumeration of type string)
- **Required:** No
- **Description:** The type of input control used to capture consent on the form, represented by a FormInputType value.

#### formTitle

- **Type:** string
- **Required:** No
- **Description:** The title displayed at the top of the consent preference form.

#### imageUrl

- **Type:** string
- **Required:** No
- **Description:** The URL of an image displayed on the consent preference form.

#### inputOptInLabel

- **Type:** string
- **Required:** No
- **Description:** The label displayed on the form input control for the opt-in option.

#### inputOptOutLabel

- **Type:** string
- **Required:** No
- **Description:** The label displayed on the form input control for the opt-out option.

#### isUnsubscribeRenderedTop

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the unsubscribe section is rendered at the top of the form. When true, it appears above the preference items; when false, below them.

#### items

- **Type:** [ConsentPrefCstmzFormItem[]](#consentprefcstmzformitem-type)
- **Required:** No
- **Description:** One or more ConsentPrefCstmzFormItem entries that define the consent preference items displayed on the form.

#### recordNameValue

- **Type:** string
- **Required:** No
- **Description:** The developer name of this consent preference form definition.

#### submitButtonLabel

- **Type:** string
- **Required:** No
- **Description:** The label displayed on the submit button of the consent preference form.

#### unsubscribeActionType

- **Type:** UnsubscribeActionType (enumeration of type string)
- **Required:** No
- **Description:** The action taken when a user submits the unsubscribe section of the form, represented by an UnsubscribeActionType value.

#### unsubscribeInputType

- **Type:** UnsubscribeInputType (enumeration of type string)
- **Required:** No
- **Description:** The type of input control used in the unsubscribe section of the form, represented by an UnsubscribeInputType value.

#### unsubscribeSectionDescription

- **Type:** string
- **Required:** No
- **Description:** The descriptive text displayed in the unsubscribe section of the form.

#### unsubscribeSectionSubmitLabel

- **Type:** string
- **Required:** No
- **Description:** The label displayed on the submit button of the unsubscribe section.

#### unsubscribeSectionTitle

- **Type:** string
- **Required:** No
- **Description:** The title displayed at the top of the unsubscribe section.

## ConsentPrefCstmzFormItem Type

Represents an item in a consent preference customization form, including its identifier, type, and value.

### Fields

#### item

- **Type:** string
- **Required:** No
- **Description:** The identifier of the form item in the consent preference customization form.

#### type

- **Type:** ConsentPrefCstmzFormItemType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of the consent preference customization form item, represented by a ConsentPrefCstmzFormItemType value.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** The value of the consent preference customization form item, corresponding to its type.

## ConsentPrefCstmzFormItemType Type

The type of an item in a consent preference customization form.

## ConsentPreferenceFormCmpnt Type

Represents a component of a consent preference form, including its type, title, index, read-only status, attributes, and JSON configuration.

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** One or more ConsentPrefFormCmpntAttr entries that define the attributes of this form component.

#### configJson

- **Type:** string
- **Required:** No
- **Description:** A JSON-formatted string that contains configuration settings for this form component.

#### formIdentifier

- **Type:** string
- **Required:** No
- **Description:** The identifier of the consent preference form that this component belongs to.

#### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this component in the form, used to determine display order.

#### readOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this form component is read-only. When read-only, users can't change its value.

#### title

- **Type:** string
- **Required:** No
- **Description:** The display title of this form component.

#### type

- **Type:** ConsentPrefFormCmpntType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of this form component, represented by a ConsentPrefFormCmpntType value.

## ConsentPreferenceFormSect Type

Represents a section of a consent preference form, including its display text, index, components, and attributes.

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** One or more ConsentPrefFormCmpntAttr entries that define the attributes of this form section.

#### components

- **Type:** [ConsentPreferenceFormCmpnt[]](#consentpreferenceformcmpnt-type)
- **Required:** No
- **Description:** One or more ConsentPreferenceFormCmpnt entries that define the components of this form section.

#### displayText

- **Type:** string
- **Required:** Yes
- **Description:** The text displayed for this section of the consent preference form.

#### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this section in the form, used to determine display order.

## ConsentPrefFormCmpntAttr Type

Represents a key-value attribute of a consent preference form component.

### Fields

#### attributeKey

- **Type:** string
- **Required:** Yes
- **Description:** The name of the attribute for the consent preference form component.

#### attributeValue

- **Type:** string
- **Required:** Yes
- **Description:** The value of the attribute for the consent preference form component.

## ConsentPrefFormCmpntType Type

The type of a consent preference form component.

## FormInputType Type

The type of input control used on a consent preference form.

## PrefCenterFormEffectiveType Type

Defines how the expiration of consent captured by a form is determined.

## PrefCenterFormEffectiveUnit Type

The unit of time used to define a relative expiration period for a consent preference form.

## UnsubscribeActionType Type

The type of action taken when a user submits the unsubscribe section of a form.

## UnsubscribeInputType Type

The type of input control used in the unsubscribe section of a form.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentPreferenceFormVer.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentPreferenceFormVer xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentPreferenceFormVer</fullName>
    <!-- <active>false</active> -->
    <!-- <apexFormHandler>ApexFormHandler</apexFormHandler> -->
    <version>0</version>
</ConsentPreferenceFormVer>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentPreferenceFormVer</name>
    </types>
    <version>XX.0</version>
</Package>
```

