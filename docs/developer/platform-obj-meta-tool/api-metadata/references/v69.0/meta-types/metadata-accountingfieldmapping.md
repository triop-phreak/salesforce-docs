---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb95846fdd5764cb98b910ecdd3637e83c28be2c5c30874e382cc7c87e38b00b
title: AccountingFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountingfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountingfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be5af12c3aeaded50c63ab8369f9dee6efefce17aa77095fc3be64ebdc2bb134
products:
  - Salesforce Platform
---

# AccountingFieldMapping

Represents the accounting field mappings to organize your data and bring it to ledger entry records.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountingFieldMapping components have the suffix `.accountingFieldMapping` and are stored in the `accountingFieldMappings` folder.

## Version

Introduced in API version 58.0.

## Fields

### accountingModelConfig

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### isForAllocationType

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### isForPaymentType

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### isForTransactionType

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (`true`) or not protected (`false`).

Default value is `false`.

### mappingBehavior

- **Type:** MappingBehaviorType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### sourceField

- **Type:** string
- **Required:** No
- **Description:** The API name of the field on the source object that is mapped to the target field.

### targetField

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an AccountingFieldMapping component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountingFieldMapping xmlns="http://soap.sforce.com/2006/04/metadata">
	<accountingModelConfig>ModelConfigOne</accountingModelConfig>
	<fullName>FieldMappingOne</fullName>
	<masterLabel>FieldMappingOne</masterLabel>
	<isForAllocationType>true</isForAllocationType>
	<isForPaymentType>true</isForPaymentType>
	<isForTransactionType>true</isForTransactionType>
	<mappingBehavior>PointInTime</mappingBehavior>
	<sourceField>TransactionJournal.MappingTargetOne__c</sourceField>
	<targetField>MappingTargetOne__c</targetField>
	<isProtected>false</isProtected>
</AccountingFieldMapping>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/​metadata">
	<types>
		<members>FieldMappingOne</members>
		<name>AccountingFieldMapping</name>
	</types>
	<version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

