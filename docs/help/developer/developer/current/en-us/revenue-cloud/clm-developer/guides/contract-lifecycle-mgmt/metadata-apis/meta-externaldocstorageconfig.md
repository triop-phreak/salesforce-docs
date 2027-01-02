---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d43c842de9eb0e3f562290fb175788ff3c9b732736f807d6fd4c00be552c9fc6
title: ExternalDocStorageConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/metadata-apis/meta-externaldocstorageconfig.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-externaldocstorageconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a993e2d2ff76077e611b3dfd4eaa18bc3d559d021da9fca28ddd3ab31ac2f80b
products:
  - Salesforce Contracts
---

# ExternalDocStorageConfig

Represents configuration, which admin makes in setup to specify the drive, path, and named credential to be used for storing documents on external drives.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits `fullName` field.

## File Suffix and Directory Location

ExternalDocStorageConfig components have the suffix `.externalDocStorageConfig` and are stored in the `externalDocStorageConfigs` folder.

## Version

ExternalDocStorageConfig components are available in API version 57.0 and later.

## Fields

### documentPath

**Type:** string

**Description:** Required.

The path from the root in the external storage where documents are stored.

### externalDocStorageIdentifier

**Type:** string

**Description:** Required.

The ID of the external document storage.

### masterLabel

**Type:** string

**Description:** Required.

A user-friendly name for ExternalDocStorageConfig, which is defined when the ExternalDocStorageConfig is created.

### namedCredential

**Type:** string

**Description:** Required.

The Named Credential associated with the External Document Storage Configuration. A named credential can be specified as an endpoint to simplify the setup of authenticated call outs.

### recordType

**Type:** string

**Description:** The record type associated with the Reference object.

### storageDriveType

**Type:** StorageDriveType (enumeration of type string)

**Description:** Required.

The external document storage drive. Possible value is MicrosoftOneDrive

### targetObject

**Type:** TargetObject (enumeration of type string)

**Description:** The target object associated with the external document storage. Possible values are `All`, `Contract`, `DocumentTemplate`, `Disclosure`, or `InfoLibraryExternalDocument`

## Declarative Metadata Sample Definition

The following is an example of a ExternalDocStorageConfig component.


```nolang
 
<?xml version="1.0" encoding="UTF-8"?>
<ExternalDocStorageConfig
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<documentPath>/Salesforce/Contracts/</documentPath>
	<externalDocStorageIdentifier>ExternalDocIdTest1234</externalDocStorageIdentifier>
	<masterLabel>Contract_Contract_Lifecycle_Management</masterLabel>
	<namedCredential>Salesforce</namedCredential>
	<recordType>ContractLifecycleManagement</recordType>
	<storageDriveType>MicrosoftOneDrive</storageDriveType>
	<targetObject>Contract</targetObject>
</ExternalDocStorageConfig>
```

The following is an example `package.xml` that references the previous definition.


```nolang

<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<fullName>ExternalDocStorageConfigObjectPackage</fullName>
	<types>
		<members>Contract_Contract_Lifecycle_Management</members>
		<name>ExternalDocStorageConfig</name>
	</types>
	<version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

