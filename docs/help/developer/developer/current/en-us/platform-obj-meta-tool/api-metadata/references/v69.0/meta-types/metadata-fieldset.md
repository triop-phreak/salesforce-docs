---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48404e18ddc4bc3fb0f06a92f16333a6a75e78d303bc219059872cadcdccde6a
title: FieldSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fieldset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0f92fc72af54febe7a7911ed70b36bbb1e85d9b04a6dc33d5285eec861d8406
products:
  - Salesforce Platform
---

# FieldSet

Represents a field set. A field set is a grouping of fields. For example, you could have a field set that contains fields describing a user's first name, middle name, last name, and business title.

Field sets can be referenced on Visualforce pages dynamically. If the page is added to a managed package, administrators can add, remove, or reorder fields in a field set to modify the fields presented on the Visualforce page without modifying any code.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 21.0.

## Fields

### availableFields

- **Type:** [FieldSetItem[]](#fieldsetitem-type)
- **Required:** No
- **Description:** An array containing all the possible fields in the field set.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. A description provided by the developer that describes the field set. This is required.

### displayedFields

- **Type:** [FieldSetItem[]](#fieldsetitem-type)
- **Required:** No
- **Description:** An array containing all the fields that are presented on the Visualforce page. The order in which a field is listed determines the order of appearance on the page.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label used to reference the field set.

## FieldSetItem Type

FieldSetItem represents an individual field in a field set.

### Fields

#### alternativeDisplayFormat

- **Type:** string
- **Required:** No

#### field

- **Type:** string
- **Required:** No
- **Description:** Required. The name of a field in a standard or custom object.

#### isFieldManaged

- **Type:** boolean
- **Required:** No
- **Description:** Read-only. Denotes whether the field was added to the field set via a managed or unmanaged package.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Read-only. Indicates whether the field is universally required (`true`) or not (`false`).

## Declarative Metadata Sample Definition

A sample XML definition of a FieldSet component is shown below.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <fieldSets>
        <fullName>FieldSetNames</fullName>
        <availableFields>
            <field>MiddleName__c</field>
        </availableFields>
        <availableFields>
            <field>Title__c</field>
        </availableFields>
        <description>FieldSet containing how to properly address someone</description>
        <displayedFields>
            <field>FirstName__c</field>
        </displayedFields>
        <displayedFields>
            <field>LastName__c</field>
        </displayedFields>
        <label>FieldSet Names</label>
    </fieldSets>
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

