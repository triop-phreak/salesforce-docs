---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 014ce21d4a3a8df047d1e480b74b3b1f5aa4460552a8d4e9919b2c455349a126
title: ChoiceList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-choicelist.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-choicelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ac81336ad07432496020706f85fdeb85c11e2840f892f6a6d87e4520d97f502
products:
  - Salesforce Platform
---

# ChoiceList

Represents the `Choicelist` dropdown field that’s used for pre-chat.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ChoiceList components have the suffix `.ChoiceList` and are stored in the `ChoiceList` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### choiceListValue

- **Type:** [ChoiceListValue[]](#choicelistvalue-type)
- **Required:** No
- **Description:** A list of choices to display in the choice list.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the choice list.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the choice list.

## ChoiceListValue Type

Represents a choice list value in the pre-chat dropdown.

### Version

Introduced in API version 62.0.

### Fields

#### embeddedServiceCustomLabels

- **Type:** [EmbeddedServiceCustomLabel[]](#embeddedservicecustomlabel-type)
- **Required:** No
- **Description:** Custom labels for the choicelist value.

#### isDefaultValue

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the choicelist value should be selected by default.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. The order of the choicelist value in the choicelist dropdown field.

#### valueName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of the choicelist.

## EmbeddedServiceCustomLabel Type

### Fields

#### customLabel

- **Type:** string
- **Required:** No

#### feature

- **Type:** EmbeddedServiceFeature (enumeration of type string)
- **Required:** No

#### labelKey

- **Type:** EmbeddedServiceLabelKey (enumeration of type string)
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a Choicelist component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ChoiceList xmlns="http://soap.sforce.com/2006/04/metadata">
    <choiceListValue>
        <embeddedServiceCustomLabels>
            <customLabel>EM_PreChat_ChoiceList_PrechatCustomFieldLabel_133xx0000004GG1_7741637</customLabel>
            <labelKey>EM_PreChat_ChoiceList_PrechatCustomFieldLabel</labelKey>
            <feature>EmbeddedMessaging</feature>
        </embeddedServiceCustomLabels>
        <isDefaultValue>true</isDefaultValue>
        <order>0</order>
        <valueName>Pizza</valueName>
    </choiceListValue>
    <choiceListValue>
        <embeddedServiceCustomLabels>
            <customLabel>EM_PreChat_ChoiceList_PrechatCustomFieldLabel_133xx0000004GG2_5523047</customLabel>
            <labelKey>EM_PreChat_ChoiceList_PrechatCustomFieldLabel</labelKey>
            <feature>EmbeddedMessaging</feature>
        </embeddedServiceCustomLabels>
        <isDefaultValue>false</isDefaultValue>
        <order>1</order>
        <valueName>Burger</valueName>
    </choiceListValue>
    <masterLabel>Food</masterLabel>
    <description>Food Choice List</description>
</ChoiceList>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ChoiceList</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

