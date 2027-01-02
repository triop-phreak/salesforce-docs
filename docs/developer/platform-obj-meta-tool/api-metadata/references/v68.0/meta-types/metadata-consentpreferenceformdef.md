---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f7859102ac354c10f8426b9f137f19caea004d80983476ccdf87be9a1323476
title: ConsentPreferenceFormDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consentpreferenceformdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentpreferenceformdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94d6e6f4ac68bccd044db47d7c0dc307d7d4b7724f66bb63b7918ab48d98c851
products:
  - Salesforce Platform
---
# ConsentPreferenceFormDef

Represents a consent preference form definition that captures the structure and configuration of a consent form.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### allowedDomains

- **Type:** [ConsentPrefFormAllowedDmn[]](#consentprefformalloweddmn-type)
- **Required:** No
- **Description:** The domains permitted to host or embed this consent preference form definition.

### country

- **Type:** string
- **Required:** No
- **Description:** The country associated with this consent preference form definition, used to scope the form to a specific country context.

### defaultVariant

- **Type:** string
- **Required:** No
- **Description:** The name of the default variant to use when rendering this consent preference form definition.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### formType

- **Type:** ConsentPreferenceFormType (enumeration of type string)
- **Required:** No
- **Description:** The type of the consent preference form, which controls how the form is classified and rendered.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### locale

- **Type:** string
- **Required:** No
- **Description:** The locale associated with this consent preference form definition, used to scope the form to a specific language and regional format.

### parentFormDef

- **Type:** string
- **Required:** No
- **Description:** The name of the parent ConsentPreferenceFormDef component from which this form definition inherits or extends its configuration.

### region

- **Type:** string
- **Required:** No
- **Description:** The geographic or administrative region associated with this consent preference form definition, used to further scope the form beyond country.

### relatedConsentTemplate

- **Type:** string
- **Required:** No
- **Description:** The name of the consent template associated with this consent preference form definition.

### versions

- **Type:** [ConsentPreferenceFormVer[]](#consentpreferenceformver-type)
- **Required:** No
- **Description:** The available versions of this consent preference form definition.

## ConsentPrefCstmzFormDef Type

Represents a customizable form definition used to capture consent preferences.

### Fields

#### captureContactPointType

- **Type:** ContactPointType
- **Required:** No
- **Description:** The type of contact point (such as email or phone) for which this form captures consent.

#### consentCaptureSource

- **Type:** string
- **Required:** No
- **Description:** The source from which consent is captured, identifying the origin or channel associated with this form definition.

#### effectiveToDate

- **Type:** date
- **Required:** No
- **Description:** The calendar date on which the consent captured through this form expires, used when the effective-to type is based on a fixed date.

#### effectiveToDateTime

- **Type:** dateTime
- **Required:** No
- **Description:** The specific date and time at which the consent captured through this form expires, used when the effective-to type requires a precise timestamp.

#### effectiveToType

- **Type:** PrefCenterFormEffectiveType (enumeration of type string)
- **Required:** No
- **Description:** The category of expiration calculation that determines when consent captured through this form expires.

#### effectiveToUnit

- **Type:** PrefCenterFormEffectiveUnit (enumeration of type string)
- **Required:** No
- **Description:** The unit of time (such as days or months) used with effectiveToValue to calculate the consent expiration period.

#### effectiveToValue

- **Type:** int
- **Required:** No
- **Description:** The numeric quantity combined with effectiveToUnit to define the duration for which consent captured through this form remains effective.

#### formDescription

- **Type:** string
- **Required:** No
- **Description:** The descriptive text displayed on the form.

#### formInputType

- **Type:** FormInputType (enumeration of type string)
- **Required:** No
- **Description:** The input control style for consent selections, such as a toggle or checkbox.

#### formTitle

- **Type:** string
- **Required:** No
- **Description:** The title text displayed at the top of the consent preference form.

#### imageUrl

- **Type:** string
- **Required:** No
- **Description:** The URL of an image displayed on the consent preference form for branding or visual context.

#### inputOptInLabel

- **Type:** string
- **Required:** No
- **Description:** The label text shown on the form input control that represents the opt-in action.

#### inputOptOutLabel

- **Type:** string
- **Required:** No
- **Description:** The label text shown on the form input control that represents the opt-out action.

#### isUnsubscribeRenderedTop

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the unsubscribe section is rendered at the top of the form. When true, the unsubscribe section appears above the other form content.

#### items

- **Type:** [ConsentPrefCstmzFormItem[]](#consentprefcstmzformitem-type)
- **Required:** No
- **Description:** The individual consent preference line items displayed on the form.

#### recordNameValue

- **Type:** string
- **Required:** No
- **Description:** The developer name or unique identifier value assigned to this form definition component.

#### submitButtonLabel

- **Type:** string
- **Required:** No
- **Description:** The label text displayed on the primary submit button of the consent preference form.

#### unsubscribeActionType

- **Type:** UnsubscribeActionType (enumeration of type string)
- **Required:** No
- **Description:** The action performed when a recipient submits the unsubscribe section of the form.

#### unsubscribeInputType

- **Type:** UnsubscribeInputType (enumeration of type string)
- **Required:** No
- **Description:** The input control style used in the unsubscribe section of the form.

#### unsubscribeSectionDescription

- **Type:** string
- **Required:** No
- **Description:** The descriptive text displayed within the unsubscribe section of the form.

#### unsubscribeSectionSubmitLabel

- **Type:** string
- **Required:** No
- **Description:** The label text displayed on the submit button within the unsubscribe section of the form.

#### unsubscribeSectionTitle

- **Type:** string
- **Required:** No
- **Description:** The title text displayed at the top of the unsubscribe section of the consent preference form.

## ConsentPrefCstmzFormItem Type

Represents a customization form item used to configure consent preference settings.

### Fields

#### item

- **Type:** string
- **Required:** No
- **Description:** The identifier or name of the specific form item within the consent preference customization form.

#### type

- **Type:** ConsentPrefCstmzFormItemType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of the customization form item, which determines how the item is interpreted and rendered.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** The value assigned to the consent preference customization form item, corresponding to the specified type.

## ConsentPrefCstmzFormItemType Type

Represents a type definition for an item used in a consent preference customization form.

## ConsentPreferenceFormCmpnt Type

Represents a component within a consent preference form.

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** The key-value attributes associated with this form component.

#### configJson

- **Type:** string
- **Required:** No
- **Description:** A JSON-formatted string containing additional configuration settings for the form component.

#### formIdentifier

- **Type:** string
- **Required:** No
- **Description:** The unique identifier of the consent preference form to which this component belongs.

#### index

- **Type:** int
- **Required:** Yes
- **Description:** The position of this component within the form, which sets its display order.

#### readOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this form component is rendered as read-only, preventing user input when true.

#### title

- **Type:** string
- **Required:** No
- **Description:** The display title or label shown for this form component.

#### type

- **Type:** ConsentPrefFormCmpntType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of this form component, which determines how the component is rendered and behaves.

## ConsentPreferenceFormSect Type

Represents a section within a consent preference form.

### Fields

#### attributes

- **Type:** [ConsentPrefFormCmpntAttr[]](#consentprefformcmpntattr-type)
- **Required:** No
- **Description:** The configurable attributes applied to this section of the form.

#### components

- **Type:** [ConsentPreferenceFormCmpnt[]](#consentpreferenceformcmpnt-type)
- **Required:** No
- **Description:** The components contained within this section of the form.

#### displayText

- **Type:** string
- **Required:** Yes
- **Description:** The label or descriptive text displayed for this section on the consent preference form.

#### index

- **Type:** int
- **Required:** Yes
- **Description:** The integer position that determines the display order of this section relative to other sections in the consent preference form.

## ConsentPreferenceFormType Type

Represents a type classification for a consent preference form.

## ConsentPreferenceFormVer Type

Represents a versioned configuration of a consent preference form.

### Fields

#### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this version of the consent preference form is active and available for use.

#### apexFormHandler

- **Type:** string
- **Required:** No
- **Description:** The name of the Apex class designated to handle form submission processing for this form version.

#### customizations

- **Type:** [ConsentPrefCstmzFormDef[]](#consentprefcstmzformdef-type)
- **Required:** No
- **Description:** The custom configurations applied to this form version.

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** The message displayed to users when an error occurs during form submission for this form version.

#### formSettings

- **Type:** string
- **Required:** No
- **Description:** A string value representing additional configuration settings applied to this form version.

#### permissionSet

- **Type:** string
- **Required:** No
- **Description:** The API name of the permission set that controls access to this form version.

#### sections

- **Type:** [ConsentPreferenceFormSect[]](#consentpreferenceformsect-type)
- **Required:** No
- **Description:** The sections displayed within this form version.

#### successMessage

- **Type:** string
- **Required:** No
- **Description:** The message displayed to users upon successful submission of this form version.

#### version

- **Type:** int
- **Required:** Yes
- **Description:** The version number of this consent preference form component, used to distinguish revisions of the same form.

## ConsentPrefFormAllowedDmn Type

Represents an allowed domain configuration for a consent preference form.

### Fields

#### urlPattern

- **Type:** string
- **Required:** Yes
- **Description:** The URL pattern that identifies a domain allowed to host the consent preference form component.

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

Represents a type classification for a component used within a consent preference form.

## FormInputType Type

Represents a type definition for the kind of input accepted within a consent preference form.

## PrefCenterFormEffectiveType Type

Represents a type value that defines the effective scope or applicability of a preference center form record.

## PrefCenterFormEffectiveUnit Type

Represents an effective unit associated with a preference center form.

## UnsubscribeActionType Type

Represents a type definition for an unsubscribe action.

## UnsubscribeInputType Type

Represents an input type used to capture the information required to process an unsubscribe request.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentPreferenceFormDef.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentPreferenceFormDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentPreferenceFormDef</fullName>
    <!-- <country>Country</country> -->
    <!-- <defaultVariant>DefaultVariant</defaultVariant> -->
    <label>Label</label>
</ConsentPreferenceFormDef>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentPreferenceFormDef</name>
    </types>
    <version>XX.0</version>
</Package>
```

