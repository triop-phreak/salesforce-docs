---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74d48b23c67abe5897201a8dd737d851287c5d8b7c6a51392a77cece095a6017
title: CustomObjectTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customobjecttranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobjecttranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26ac37056f9288a1ebb0b0e2109eb35354c36ec2e8d2ddf81bfe99fe2a9f45dd
products:
  - Salesforce Platform
---

# CustomObjectTranslation

This metadata type allows you to translate custom objects for a variety of languages.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

 The ability to translate component labels is part of the Translation Workbench.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Local translations are stored in a file with a format of `customObjectName__c-lang.objectTranslation`, where `customObjectName__c` is the custom object name, and `lang` is the translation language. A sample file name for German translations is `myCustomObject__c-de.objectTranslation`.

Similarly, packaged translations are stored in a file with a format of `customObjectName-pkgNamespace__c-lang.objectTranslation`, where `customObjectName-pkgNamespace__c` is the custom object and package namespace, and `lang` is the translation language. A sample file name for German translations in a package with the namespace of Acme is `myCustomObject-Acme__c-de.objectTranslation`. Custom object translations are stored in the objectTranslations folder in the corresponding package directory.

Custom object translations are stored in the `objectTranslations` folder in the corresponding package directory.

## Version

Introduced in API version 14.0.

## Fields

### caseValues

- **Type:** [ObjectNameCaseValue[]](#objectnamecasevalue-type)
- **Required:** No
- **Description:** Different combinations of the custom object with regard to article, plural, possessive, and case.

### fields

- **Type:** [CustomFieldTranslation[]](#customfieldtranslation-type)
- **Required:** No
- **Description:** A list of translations for the custom fields associated with the custom object.

### fieldSets

- **Type:** [FieldSetTranslation[]](#fieldsettranslation-type)
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** A list of field set translations.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The name of the custom object and the translation language with a format of `customObjectName`-`lang`, where `customObjectName` is the custom object name, and `lang` is the translation language.

Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

### gender

- **Type:** [Gender (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#gender-type)
- **Required:** No
- **Description:** Indicates the gender of the noun that represents the object. Used for languages where words need different treatment depending on their gender.

### layouts

- **Type:** [LayoutTranslation[]](#layouttranslation-type)
- **Required:** No
- **Description:** A list of page layout translations.

### listViews

- **Type:** [ListViewTranslation[]](#listview-type)
- **Required:** No
- **Description:** Translations of custom list view names. Represents the same list view names that admins can translate in Translation Workbench. Available in API version 69.0 and later.

### namedFilters

- **Type:** NamedFilterTranslation[]
- **Required:** No
- **Description:** A list of translations for lookup filter error messages associated with the custom object.

This field has been removed as of API version 30.0 and is only available in prior versions. The translation metadata associated with a lookup filter is now represented by the `lookupFilter` field in the [CustomFieldTranslation](#customfieldtranslation-type) subtype.

### nameFieldLabel

- **Type:** string
- **Required:** No
- **Description:** The label for the name field. Maximum of 80 characters. When you deploy a change to `nameFieldLabel`, also include at least one top-level `caseValues` entry with a nonempty value. Otherwise, the deployment succeeds but doesn’t apply the `nameFieldLabel `change.

### quickActions

- **Type:** [QuickActionTranslation[]](#quickactiontranslation-type)
- **Required:** No
- **Description:** A list of translations for actions.

### recordTypes

- **Type:** [RecordTypeTranslation[]](#recordtypetranslation-type)
- **Required:** No
- **Description:** A list of record type translations.

### sharingReasons

- **Type:** [SharingReasonTranslation[]](#sharingreasontranslation-type)
- **Required:** No
- **Description:** A list of sharing reason translations.

### standardFields

- **Type:** [StandardFieldTranslation[]](#standardfieldtranslation-type)
- **Required:** No

### startsWith

- **Type:** [StartsWith (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#startswith-type)
- **Required:** No
- **Description:** Indicates whether the noun starts with a vowel, consonant, or is a special character. This is used for languages where words need different treatment depending on the first character.

### validationRules

- **Type:** [ValidationRuleTranslation[]](#validationruletranslation-type)
- **Required:** No
- **Description:** A list of validation rule translations.

### webLinks

- **Type:** [WebLinkTranslation[]](#weblinktranslation-type)
- **Required:** No
- **Description:** A list of web link translations.

### workflowTasks

- **Type:** [WorkflowTaskTranslation[]](#workflowtasktranslation-type)
- **Required:** No
- **Description:** A list of workflow task translations.

## CustomFieldTranslation Type

CustomFieldTranslation contains details for a custom field translation. In API versions 37.0 and earlier standard picklist values could be translated with CustomFieldTranslation. In API version 38.0, use StandardValueSetTranslation instead. For more details, see [CustomField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md).

**note:** Not every language supports all the possible values for the fields in CustomFieldTranslation. For language-specific supported values, see the fully supported languages and end-user languages appendices.

**note:** Not every language supports all the possible values for the fields in CustomFieldTranslation. For language-specific supported values, see the fully supported languages and end-user languages appendices.

### Fields

#### caseValues

- **Type:** [ObjectNameCaseValue[]](#objectnamecasevalue-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Different combinations of the custom object with regard to article, plural, possessive, and case.

#### description

- **Type:** string
- **Required:** No
- **Description:** Translation for the custom field description.

#### gender

- **Type:** [Gender (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#gender-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** 

#### help

- **Type:** string
- **Required:** No
- **Description:** Translation for the text that displays in the field-level help hover text for this field.

#### label

- **Type:** string
- **Required:** No
- **Description:** Translation for the label. Maximum of 40 characters.

#### lookupFilter

- **Type:** [LookupFilterTranslation](#lookupfiltertranslation-type)
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Represents the translation metadata associated with a lookup filter.

LookupFilter isn’t supported on the article type object.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the field relative to the custom object; for example, `MyField__c`.

#### picklistValues

- **Type:** [PicklistValueTranslation[]](#picklistvaluetranslation-type)
- **Required:** No
- **Description:** List of translations for picklist values. See PicklistValue.

Note: “Subject” on the Task object is a text field, not a picklist value. It can’t be retrieved via Metadata API. Translations can be provided via the Translation Workbench.

#### relationshipLabel

- **Type:** string
- **Required:** No
- **Description:** Translation for a lookup relationship label. A lookup relationship allows a field to be associated with another field. The relationship field allows users to select an option from a list of values defined by the other field. Maximum of 80 characters.

#### startsWith

- **Type:** [StartsWith (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#startswith-type)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates whether the noun starts with a vowel, consonant, or is a special character. Used for languages where words need different treatment depending on the first character.

## FieldSetTranslation Type

FieldSetTranslation contains details for a field set translation. For more details, see [FieldSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldset.md). Available in API 41.0 and later.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the field set label. Maximum of 80 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field set name.

## LayoutSectionTranslation Type

LayoutSectionTranslation contains details for a page layout section translation. For more details, see [LayoutSection](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-layout.md#layoutsection-type).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the label. Maximum of 765 characters.

#### section

- **Type:** string
- **Required:** Yes
- **Description:** Required. The section name.

## LayoutTranslation Type

LayoutTranslation contains details for a page layout translation. For more details, see Fields.

### Fields

#### layout

- **Type:** string
- **Required:** Yes
- **Description:** Required. The layout name.

#### layoutType

- **Type:** string
- **Required:** No

#### sections

- **Type:** [LayoutSectionTranslation[]](#layoutsectiontranslation-type)
- **Required:** No
- **Description:** An array of layout section translations.

## ListView Type

Represents the translation of a custom list view name. This subtype is used in the listViews field of CustomObjectTranslation. Available in API version 69.0 and later.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The translated name of the list view.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** The API name of the list view. For list views in a managed package, include the namespace prefix.

## LookupFilterTranslation Type

LookupFilterTranslation shows a translation for a lookup filter error message associated with the custom object. Replaces NamedFilterTranslation.

### Version

Introduced in API version 30.0.

### Fields

#### errorMessage

- **Type:** string
- **Required:** Yes
- **Description:** The error message that appears if the lookup filter fails.

#### informationalMessage

- **Type:** string
- **Required:** Yes
- **Description:** The information message displayed on the page. Use to describe things some users don't understand, such as why certain items are excluded in the lookup filter.

## NamedFilterTranslation Type

NamedFilterTranslation has been removed as of API version 30.0 and is only available in previous API versions.

NamedFilterTranslation shows a list of translations for lookup filter error messages associated with the custom object. See [NamedFilter](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-namedfilter.md) for more information.

### Fields

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** The error message that appears if the lookup filter fails.

#### informationalMessage

- **Type:** string
- **Required:** No
- **Description:** The information message displayed on the page. Use to describe things the user doesn’t understand, such as why certain items are excluded in the lookup filter.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the lookup filter. If you create this field in the user interface, a name is automatically assigned. If you create this field through Metadata API, you must include the `name` field.

## ObjectNameCaseValue Type

ObjectNameCaseValue supports multiple cases and definitions of the custom object name to allow usage in various grammatical contexts.

**note:** Not every language supports all the possible values for the fields in ObjectNameCaseValue. For language-specific supported values, see the fully supported languages and end-user languages appendices.

**note:** Not every language supports all the possible values for the fields in ObjectNameCaseValue. For language-specific supported values, see the fully supported languages and end-user languages appendices.

### Fields

#### article

- **Type:** Article (enumeration of type string)
- **Required:** No
- **Description:** English has two types of articles: definite (`the`) and indefinite (`a`, `an`). The usage of these articles depends mainly on whether you're referring to any member of a group, or to a specific member of a group.
- **Possible values:**
  - **Definite**
  - **Indefinite**
  - **None**

#### caseType

- **Type:** CaseType (enumeration of type string)
- **Required:** No
- **Description:** The case of the custom object name.
- **Possible values:**
  - **Ablative**
  - **Accusative**
  - **Adessive**
  - **Allative**
  - **Causalfinal**
  - **Dative**
  - **Delative**
  - **Distributive**
  - **Elative**
  - **Essive**
  - **Essiveformal**
  - **Genitive**
  - **Illative**
  - **Inessive**
  - **Instrumental**
  - **Lative**
  - **Locative**
  - **Nominative**
  - **Objective**
  - **Partitive**
  - **Prepositional**
  - **Subjective**
  - **Sublative**
  - **Superessive**
  - **Termanative**
  - **Translative**
  - **Vocative**

#### plural

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the `value` field is plural (`true`) or singular (`false`).

#### possessive

- **Type:** Possessive (enumeration of type string)
- **Required:** No
- **Description:** The possessive case of a language is a grammatical case used to indicate a relationship of possession.
- **Possible values:**
  - **First**
  - **None**
  - **Second**

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value or label in this grammatical context.

## PicklistValueTranslation Type

PicklistValueTranslation contains details for translation of a picklist value from a local, custom picklist field. For more details, see Picklist (Including Dependent Picklist).

### Fields

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The picklist value defined on the setup page in the application. Displayed wherever a translated label isn't available.

#### translation

- **Type:** string
- **Required:** No
- **Description:** Required. Translation for the value.

## QuickActionTranslation Type

QuickActionTranslation contains details for an action label in the user interface. For more information, see [QuickAction](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-quickaction.md).

### Fields

#### aspect

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Identifies which quick action label the translated text belongs to. Use this field only when you want to use different strings for the quick action's field label and informational message. Valid values are `Master` and `InfoMessage`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the label. Maximum of 765 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The quick action name.

## RecordTypeTranslation Type

RecordTypeTranslation contains details for a record type name translation. For more details, see [RecordType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordtype.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Translation for the record type description.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the label. Maximum of 765 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The record type name.

## SharingReasonTranslation Type

SharingReasonTranslation contains details for a sharing reason translation. For more details, see [SharingReason](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingreason.md).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the sharing reason.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The sharing reason name.

## StandardFieldTranslation Type

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### name

- **Type:** string
- **Required:** Yes

## ValidationRuleTranslation Type

ValidationRuleTranslation contains details for a validation rule translation. For more details, see [ValidationRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-validationrule.md).

### Fields

#### errorMessage

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the error message associated with the validation rule failure.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The validation rule name.

## WebLinkTranslation Type

WebLinkTranslation contains details for a web link translation. For more details, see [WebLink](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-weblink.md).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Translation for the web link label. Maximum of 765 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The web link name.

## WorkflowTaskTranslation Type

WorkflowTaskTranslation contains details for a workflow task translation. For more details, see [Workflow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workflow.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Translation for the workflow task description.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The workflow task name.

#### subject

- **Type:** string
- **Required:** No
- **Description:** Translation for the workflow task subject.

## Declarative Metadata Sample Definitions

This sample XML definition shows a CustomObjectTranslation for the Description__c object in German, with one custom field, Summary__c. The name and location of the file containing this definition would be `objectTranslations/Description__c-de.objectTranslation`.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObjectTranslation xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseValues>
        <caseType>Nominative</caseType>
        <plural>false</plural>
        <value>Beschreibung</value>
    </caseValues>
    <caseValues>
        <caseType>Nominative</caseType>
        <plural>true</plural>
        <value>Beschreibungen</value>
    </caseValues>
    <caseValues>
        <caseType>Accusative</caseType>
        <plural>false</plural>
        <value>Beschreibung</value>
    </caseValues>
    <caseValues>
        <caseType>Accusative</caseType>
        <plural>true</plural>
        <value>Beschreibungen</value>
    </caseValues>
    <caseValues>
        <caseType>Genitive</caseType>
        <plural>false</plural>
        <value>Beschreibung</value>
    </caseValues>
    <caseValues>
        <caseType>Genitive</caseType>
        <plural>true</plural>
        <value>Beschreibungen</value>
    </caseValues>
    <caseValues>
        <caseType>Dative</caseType>
        <plural>false</plural>
        <value>Beschreibung</value>
    </caseValues>
    <caseValues>
        <caseType>Dative</caseType>
        <plural>true</plural>
        <value>Beschreibungen</value>
    </caseValues>
    <fields>
        <label>Zusammenfassung</label>
        <name>Summary__c</name>
    </fields>
    <gender>Feminine</gender>
    <nameFieldLabel>Beschreibungen</nameFieldLabel>
</CustomObjectTranslation>
```

This sample XML definition shows a CustomObjectTranslation for the Account object, renaming Account to Client (Kunde) in German. The Account object has one standard field, account_number, and one custom field, Account_Code__c. The name and location of the file containing this definition would be `objectTranslations/Account-de.objectTranslation`.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObjectTranslation xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseValues>
        <caseType>Nominative</caseType>
        <plural>false</plural>
        <value>Kunde</value>
    </caseValues>
    <caseValues>
        <caseType>Nominative</caseType>
        <plural>true</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Accusative</caseType>
        <plural>false</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Accusative</caseType>
        <plural>true</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Genitive</caseType>
        <plural>false</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Genitive</caseType>
        <plural>true</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Dative</caseType>
        <plural>false</plural>
        <value>Kunden</value>
    </caseValues>
    <caseValues>
        <caseType>Dative</caseType>
        <plural>true</plural>
        <value>Kunden</value>
    </caseValues>
    <fields>
        <caseValues>
            <caseType>Nominative</caseType>
            <plural>false</plural>
            <value>Kundennummer</value>
        </caseValues>
        <caseValues>
            <caseType>Nominative</caseType>
            <plural>true</plural>
            <value>Kundennummern</value>
        </caseValues>
        <gender>Feminine</gender>
        <name>account_number</name>
    </fields>
    <fields>
        <label>Kunden-Code</label>
        <name>Account_Code__c</name>
    </fields>
    <gender>Masculine</gender>
</CustomObjectTranslation>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

