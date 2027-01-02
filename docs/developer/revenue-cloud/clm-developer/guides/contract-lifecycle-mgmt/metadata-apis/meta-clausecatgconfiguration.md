---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59bfb4da1edb8634b4cadca21f826d337e8f2c07e17133eb10ee1edfe66a4e35
title: ClauseCatgConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/metadata-apis/meta-clausecatgconfiguration.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-clausecatgconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 153136436a2951d74b99d2a0479ef753bd89f378780e1302272fbe4bc5bf688e
products:
  - Salesforce Contracts
---

# ClauseCatgConfiguration

Represents the configuration about the library category that can be used by a user in their response document.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits `fullName` field.

## File Suffix and Directory Location

ClauseCatgConfiguration components have the suffix `.clauseCatgConfiguration` and are stored in the `clauseCatgConfigurations` folder.

## Version

ClauseCatgConfiguration components are available in API version 57.0 and later.

## Special Access Rules

ClauseManagementAddOn license is required.

## Fields

### description

**Type:** string

**Description:** The description about the clause category configuration.

### isProtected

**Type:** boolean

**Description:** An auto-generated value that doesn’t currently impact the behavior of the metadata type.

### masterLabel

**Type:** string

**Description:** Required.

A user-friendly name for ClauseCatgConfiguration, which is defined when the ClauseCatgConfiguration is created.

### usageType

**Type:** ClmCategoryUsageType (enumeration of type string)

**Description:** Required.

The usage type of the clause category configuration. Possible values are `ContractClauseCategory` or `DisclosureCategory`

## Declarative Metadata Sample Definition

The following is an example of a ClauseCatgConfiguration component.


```nolang

<?xml version="1.0" encoding="UTF-8"?>
<ClauseCatgConfiguration
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<description>This is how to add description for Contract Clause Category</description>
	<usageType>ContractClauseCategory</usageType>
	<isProtected>false</isProtected>
	<masterLabel>Contract Clause Cat</masterLabel>
</ClauseCatgConfiguration>
```

The following is an example `package.xml` that references the previous definition.


```nolang

<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<fullName>Pkg</fullName>
	<types>
		<members>DisclosureCategory</members>
		<members>ContractClauseCategory</members>
		<name>ClauseCatgConfiguration</name>
	</types>
	<version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

