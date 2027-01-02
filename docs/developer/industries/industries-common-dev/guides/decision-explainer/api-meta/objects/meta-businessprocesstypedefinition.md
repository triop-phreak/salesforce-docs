---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3c2413a00c72a24a5628f1080be37e54c6dbb12c83a81c68a1092baf7885c18
title: BusinessProcessTypeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/api-meta/objects/meta-businessprocesstypedefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-businessprocesstypedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0b618155fd008e7f0d5d7395fb46bf92d93694ec9d50bc16ac04bc607f88eb2
products:
  - Industry Solutions
---



# BusinessProcessTypeDefinition

Represents the definition of the business process type within an application domain.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

BusinessProcessTypeDefinition components have the suffix `.businessProcessTypeDefinition` and are stored in the `businessProcessTypeDefinition` folder.

## Version

BusinessProcessTypeDefinition components are available in API version 57.0 and later.

## Fields

### applicationUsageType

- **Field Type**: AppDomainUsageType (enumeration of type string)
- **Description**: Required. The application's domain that defines the business process type definition.

  Possible value:

  - `ExplainabilityService`

### description

- **Field Type**: string
- **Description**: The description of the business process type definition.

### masterLabel

- **Field Type**: string
- **Description**: Required. A user-friendly name for BusinessProcessTypeDefinition, which is defined when the BusinessProcessTypeDefinition is created.

## Declarative Metadata Sample Definition

The following is an example of a BusinessProcessTypeDefinition component.



```xml

<?xml version="1.0" encoding="UTF-8"?>

<BusinessProcessTypeDefinition
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<masterLabel>ProcessType1</masterLabel>
	<description>Process Type 1</description>
	<applicationUsageType>ExplainabilityService</applicationUsageType>
</BusinessProcessTypeDefinition>
```

The following is an example `package.xml` that references the previous definition.



```nolang
<?xml version="1.0" encoding="UTF-8"?>

<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>BusinessProcessTypeDefinition</name>
	</types>
	<version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File



### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
