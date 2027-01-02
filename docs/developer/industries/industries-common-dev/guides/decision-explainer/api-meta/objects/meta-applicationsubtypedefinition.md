---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ffb9dc625a6ad24e21eca9ddbcce859e6bb72d782dae5d8c546f651ebd11e4
title: ApplicationSubtypeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/api-meta/objects/meta-applicationsubtypedefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-applicationsubtypedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf7bd3127771085dca189cb6b5753fb4114cf89966134a108410e30a9f4bea85
products:
  - Industry Solutions
---

# ApplicationSubtypeDefinition

Represents a subtype of an application. Create application subtype definitions to define the types of applications used in your Decision Explainer entities.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ApplicationSubtypeDefinition components have the suffix `.applicationSubtypeDefinition` and are stored in the `applicationSubtypeDefinition` folder.

## Version

ApplicationSubtypeDefinition components are available in API version 57.0 and later.

## Fields

### applicationUsageType

- **Field Type**: AppDomainUsageType (enumeration of type string)
- **Description**: Required.

  The application's domain that defines the application's subtype.

  Possible value:

  - `ExplainabilityService`

### description

- **Field Type**: string
- **Description**: The description of the application subtype definition.

### masterLabel

- **Field Type**: string
- **Description**: Required. A user-friendly name for ApplicationSubtypeDefinition, which is defined when the ApplicationSubtypeDefinition is created.

## Declarative Metadata Sample Definition

The following is an example of an ApplicationSubtypeDefinition component.



```xml

<?xml version="1.0" encoding="UTF-8"?>
<ApplicationSubtypeDefinition
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<masterLabel>ApplicationSubtype1</masterLabel>
	<description>Application Subtype 1</description>
	<applicationUsageType>ExplainabilityService</applicationUsageType>
</ApplicationSubtypeDefinition>
```

The following is an example `package.xml` that references the previous definition.



```nolang
<?xml version="1.0" encoding="UTF-8"?>

<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>ApplicationSubtypeDefinition</name>
	</types>
	<version>57.0</version>
</Package>
```
