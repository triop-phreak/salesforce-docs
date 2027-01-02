---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1b731bc4a5d3af6075b4e58d4a2c61d314d033938980568a3321e1ef31ab396
title: MlDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mldomain.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mldomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7de6c40f64c037d1f4a1bd67cca9c72aeac06903ab568ef4d8ba78738edc31b
products:
  - Salesforce Platform
---
# MlDomain

Represents an Einstein Intent Set.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MlDomain components have the suffix `.mlDomain` and are stored in the `mlDomains` folder.

## Version

Introduced in API version 43.0.

## Special Access Rules

This object is available only if Chat and Einstein Bots are enabled in your org.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Einstein Intent Set description.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Einstein Intent Set name.

### mlIntents

- **Type:** [MlIntent[]](#mlintent-type)
- **Required:** No
- **Description:** List of intents under this Einstein Intent Set.

### mlSlotClasses

- **Type:** [MlSlotClass[]](#mlslotclass-type)
- **Required:** No
- **Description:** List of entities under this Einstein Intent Set.

## MlIntent Type

An intent in an Einstein Intent Set.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Einstein Intent Set description.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. This unique name prevents conflicts with other Einstein Intent Sets associated with the same bot version. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Einstein Intent Set name.

#### mlIntentUtterances

- **Type:** [MlIntentUtterance[]](#mlintentutterance-type)
- **Required:** No
- **Description:** List of customer inputs for this intent.

#### relatedMlIntents

- **Type:** [MlRelatedIntent[]](#mlrelatedintent-type)
- **Required:** No
- **Description:** List of intents within an Einstein Intent Set used to expand customer inputs for this intent. Only intents within local Einstein Intent Sets have related intents.

## MlIntentUtterance Type

A customer input for this intent.

### Fields

#### language

- **Type:** Language (enumeration of type string)
- **Required:** No

#### utterance

- **Type:** string
- **Required:** Yes
- **Description:** A customer input or natural language query that triggers the parent intent.

## MlRelatedIntent Type

An intent in an Einstein Intent Set used to expand customer inputs for this intent. Only intents within local Einstein Intent Sets have related intents.

### Fields

#### relatedMlIntent

- **Type:** string
- **Required:** Yes
- **Description:** Name of the intent that is used to extend the customer inputs of the current parent intent.

## MlSlotClass Type

An entity in this Einstein Intent Set.

### Fields

#### dataType

- **Type:** MlSlotClassDataType (enumeration of type string)
- **Required:** Yes
- **Description:** A list of the data types available for the MISlotClass.
- **Possible values:**
  - **Text**
  - **Number**
  - **Boolean**
  - **Date**
  - **DateTime**
  - **Currency**

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of an Einstein Bot entity.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. This unique name prevents conflicts with other entities in an Einstein Intent Set. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### extractionRegex

- **Type:** string
- **Required:** No
- **Description:** Regular expression used to extract an entity when the type is set to `Pattern`.

#### extractionType

- **Type:** MlSlotClassExtractionType (enumeration of type string)
- **Required:** No
- **Description:** Required.
- **Possible values:**
  - **Pattern**
  - **Value**

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Label that identifies an entity throughout the Salesforce user interface.

#### mlSlotClassValues

- **Type:** [MlSlotClassValue[]](#mlslotclassvalue-type)
- **Required:** No
- **Description:** List of entity values associated with an entity of type `Value`.

## MlSlotClassValue Type

An entity value associated with an entity of type `Value`.

### Fields

#### synonymGroup

- **Type:** [SynonymGroup](#synonymgroup-type)
- **Required:** No
- **Description:** Represents a list of terms or synonyms for the current entity value.

#### synonymGroups

- **Type:** [SynonymGroup[]](#synonymgroup-type)
- **Required:** No

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Single value used to extract an entity of type `Value`.

## SynonymGroup Type

Represents a group of synonymous words or phrases.

### Fields

#### languages

- **Type:** Language (enumeration of type string)[]
- **Required:** No
- **Description:** Required. Specifies the languages the value list applies to. If value list items are specific to a single language, specify only that language. If the value list items apply to multiple languages, specify multiple languages for one value list.

#### terms

- **Type:** string[]
- **Required:** No
- **Description:** Required. A word or phrase synonymous with other terms in the value list.

## Declarative Metadata Sample Definition

The following is an example of an MlDomain.

```
<?xml version="1.0" encoding="UTF-8"?>
<MlDomain xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>TestDomainMetadata</label>
    <description>This is domain 2 for metadata testing</description>
    <mlIntents>
        <developerName>Test_Intent_New</developerName>
        <label>Test Intent New</label>
        <mlIntentUtterances>
            <utterance>Utterance Hello</utterance>
        </mlIntentUtterances>
        <mlIntentUtterances>
            <utterance>Utterance Hi</utterance>
        </mlIntentUtterances>
        <mlIntentUtterances>
            <utterance>Utterance What</utterance>
        </mlIntentUtterances>
    </mlIntents>
    <mlIntents>
        <developerName>Test_Intent_New2</developerName>
        <label>Test Intent New 2</label>
    </mlIntents>
    <mlSlotClasses>
        <developerName>Test_Entity1</developerName>
        <label>Test Entity 1</label>
        <extractionType>Value</extractionType>
        <mlSlotClassValues>
                <value>Choice value 1</value>
            </mlSlotClassValues>
            <mlSlotClassValues>
                <value>Choice value 2</value>
            </mlSlotClassValues>
    </mlSlotClasses>
    <mlSlotClasses>
        <developerName>Test_Entity2</developerName>
        <label>Test Entity 2</label>
        <extractionType>Pattern</extractionType>
    </mlSlotClasses>
    <mlSlotClasses>
            <dataType>Text</dataType>
            <description>Valid Email Address</description>
            <developerName>Email</developerName>
            <extractionRegex>\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b</extractionRegex>
            <extractionType>Pattern</extractionType>
            <label>Email</label>
    </mlSlotClasses>
    <mlSlotClasses>
        <developerName>airport</developerName>
        <extractionType>Value</extractionType>
        <label>airport</label>
        <mlSlotClassValues>
            <synonymGroup>
                <languages>en_US</languages>
                <terms>San Francisco</terms>
                <terms>The City</terms>
            </synonymGroup>
            <value>SFO</value>
        </mlSlotClassValues>
        <mlSlotClassValues>
            <synonymGroup>
                <languages>en_US</languages>
                <terms>Oakland</terms>
                <terms>The Town</terms>
            </synonymGroup>
            <value>OAK</value>
        </mlSlotClassValues>
    </mlSlotClasses>
</MlDomain>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>TestDomainMetadata</members>
        <name>MlDomain</name>
    </types>
    <version>43.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

