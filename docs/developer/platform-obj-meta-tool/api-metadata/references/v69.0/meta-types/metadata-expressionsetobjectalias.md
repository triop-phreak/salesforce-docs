---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f852651a5b58fc3496a3b4416acde643fdafb71c1c4af11d3d4c75bf52eb800c
title: ExpressionSetObjectAlias
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-expressionsetobjectalias.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-expressionsetobjectalias.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c74ad46bf657ac849b2a87cce872a9634198b4ffb5e2be12e24252d851949f6a
products:
  - Salesforce Platform
---

# ExpressionSetObjectAlias

Represents information about the alias of the source object that’s used in an expression set.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExpressionSetObjectAlias components have the suffix `.expressionSetObjectAlias` and are stored in the `expressionSetObjectAlias` folder.

## Version

Introduced in API version 56.0.

## Fields

### dataType

- **Type:** ExpsSetObjectDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### mappings

- **Type:** [ExpressionSetObjectAliasField[]](#expressionsetobjectaliasfield-type)
- **Required:** No
- **Description:** The mapping between a source field and its corresponding field alias.

### objectApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### usageType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

## ExpressionSetObjectAliasField Type

The fields associated with the source object for which the object alias is created.

### Fields

#### dataType

- **Type:** ExpsSetDataType (enumeration of type string)
- **Required:** No

#### decimalScale

- **Type:** int
- **Required:** No

#### fieldAlias

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an ExpressionSetObjectAlias component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExpressionSetObjectAlias xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataType>sObject</dataType>
    <mappings>
        <fieldAlias>dum2</fieldAlias>
        <sourceFieldName>CreatedBy.Contact.Name</sourceFieldName>
    </mappings>
    <mappings>
        <fieldAlias>dum3</fieldAlias>
        <sourceFieldName>CreatedBy.Name</sourceFieldName>
    </mappings>
    <mappings>
        <fieldAlias>dum1</fieldAlias>
        <sourceFieldName>Owner.Contact.Name</sourceFieldName>
    </mappings>
    <objectApiName>Account</objectApiName>
    <usageType>Bre</usageType>
</ExpressionSetObjectAlias>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>ExpressionSetObjectAlias</name>
	</types>
	<version>69.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

