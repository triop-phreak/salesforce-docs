---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 634c50de31603bddc26c705d40a3a80daf7be6916455b35474ac22285eccfad5
title: DecisionMatrixDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-decisionmatrixdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-decisionmatrixdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eaa11df7968d4baa0f53ef6b1540dc4d0b0e0508dddd1859b6f940a25fd9f0e
products:
  - Salesforce Platform
---
# DecisionMatrixDefinition

Represents a definition of a decision matrix.

**note:** Before deploying a decision matrix or a decision matrix version to a target org, review these [decision matrix migration considerations](https://help.salesforce.com/s/articleView?id=ind.decision_matrix_migration_considerations.htm&type=5).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DecisionMatrixDefinition components have the suffix `.decisionMatrixDefinition` and are stored in the `decisionMatrixDefinition` folder.

## Version

Introduced in API version 55.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Describes a decision matrix definition.

### groupKey

- **Type:** string
- **Required:** No
- **Description:** A key for grouping matrix rows in different versions, such as a geographic region or a product code.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### processType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** No
- **Description:** The process type that uses the expression set rule.

### subGroupKey

- **Type:** string
- **Required:** No
- **Description:** A subgroup key for grouping matrix rows in different versions, such as a geographic region or a product code. For example, if the `groupKey` is `Country`, the `subGroupKey` can be `State` or `Province`.

### type

- **Type:** DecisionMatrixType (enumeration of type string)
- **Required:** No
- **Description:** The type of a decision matrix.

### versions

- **Type:** [DecisionMatrixDefinitionVersion[]](#decisionmatrixdefinitionversion-type)
- **Required:** No
- **Description:** Represents an array of decision matrix version definitions in a decision matrix. This array must contain at least one version.

## DecisionMatrixDefinitionVersion Type

Represents a definition of a decision matrix version.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### columns

- **Type:** [DecisionMatrixDefinitionVersionColumn[]](#decisionmatrixdefinitionversioncolumn-type)
- **Required:** No
- **Description:** Represents an array of columns in a decision matrix definition version.

#### decisionMatrixDefinition

- **Type:** string
- **Required:** No
- **Description:** The full name of a decision matrix version.

#### endDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date until which a decision matrix definition version is available for use.

#### groupKeyValue

- **Type:** string
- **Required:** No
- **Description:** The value of the `groupKey` for a decision matrix definition version. For example, if the `groupKey` is `Country`, the `groupKeyValue` can be `United States`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### rank

- **Type:** int
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** The rank of the `Decision Matrix Definition Version`. When more than one enabled version matches a decision matrix call, and the start date time to end date time spans overlap, the version with the highest rank is chosen.

#### startDate

- **Type:** dateTime
- **Required:** Yes
- **Description:** Required.

#### status

- **Type:** DecisionMatrixDefStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### subGroupKeyValue

- **Type:** string
- **Required:** No
- **Description:** The value of the subgroup key for a decision matrix definition version. For example, if the `subGroupKey` is `State` or `Province`, the `subGroupKeyValue` can be `California`.

#### versionNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

## DecisionMatrixDefinitionVersionColumn Type

Represents a definition of a column in a decision matrix definition version.

### Fields

#### columnType

- **Type:** DecisionMatrixColumnType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### dataType

- **Type:** DecisionMatrixDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### displaySequence

- **Type:** int
- **Required:** Yes
- **Description:** Required.

#### isWildcardColumn

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### rangeValue

- **Type:** string
- **Required:** No
- **Description:** A list of values that define range boundaries.

#### wildcardValue

- **Type:** string
- **Required:** No
- **Description:** The wildcard value such as `ALL`.

## ExpsSetProcessType Type

Process type of an expression set. The values you can use depend on the industry solution and the permission sets in the org.

## Declarative Metadata Sample Definition

The following is an example of a DecisionMatrixDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DecisionMatrixDefinition
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<label>HealthCloudUM_ValidRegions</label>
	<type>Standard</type>
	<versions>
		<fullName>HealthCloudUM_ValidRegions_V1</fullName>
		<columns>
			<columnType>Input</columnType>
			<dataType>Text</dataType>
			<displaySequence>2</displaySequence>
			<isWildcardColumn>false</isWildcardColumn>
			<name>State</name>
		</columns>
		<columns>
			<columnType>Input</columnType>
			<dataType>Text</dataType>
			<displaySequence>1</displaySequence>
			<isWildcardColumn>false</isWildcardColumn>
			<name>City</name>
		</columns>
		<columns>
			<columnType>Output</columnType>
			<dataType>Boolean</dataType>
			<displaySequence>3</displaySequence>
			<isWildcardColumn>false</isWildcardColumn>
			<name>IsValid</name>
		</columns>
		<decisionMatrixDefinition>HealthCloudUM_ValidRegions</decisionMatrixDefinition>
		<label>HealthCloudUM_ValidRegions V1</label>
		<startDate>2022-05-02T13:04:06.000Z</startDate>
		<status>Draft</status>
		<versionNumber>1</versionNumber>
	</versions>
</DecisionMatrixDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>DecisionMatrixDefinition</name>
	</types>
	<version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

