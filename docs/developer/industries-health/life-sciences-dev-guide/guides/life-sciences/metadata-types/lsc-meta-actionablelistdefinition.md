---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c82f90676bd177bc32248a5e487414b191f73057a50fc854cbe980b5c463ebd
title: ActionableListDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/metadata-types/lsc-meta-actionablelistdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-meta-actionablelistdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab2ed67d58affe0bfcaa9d4fc3a1ea86d91173261dc5185f21a06a83c609584b
products:
  - Life Sciences
---

# ActionableListDefinition

Represents the data source definition details associated with an actionable list.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ActionableListDefinition components have the suffix `.actionableListDefinition` and are stored in the `actionableListDefinitions` folder.

## Version

ActionableListDefinition components are available in API version 57.0 and later.

## Fields

### actionableListDatasetColumns

- **Field Type**: [ActionableListDatasetColumn](#actionablelistdatasetcolumn-fields)[]
- **Description**: The object that stores columns in a dataset associated with an actionable list.

### actionableListMemberStatuses

- **Field Type**: [ActionableListMemberStatus](#actionablelistmemberstatus-fields)[]
- **Description**: The object that stores the status and the corresponding status icon details of an individual actionable list member.

### batchCalcJobDefinition

- **Field Type**: string
- **Description**: The batch calculation job definition that's associated with the creation of an actionable list. This field is a relationship field.

### datasetName

- **Field Type**: string
- **Description**: The name of the dataset that is associated with the actionable list.

### edgeMart

- **Field Type**: string
- **Description**: The edgemart dataset that's associated with the actionable list. Available in API version 58.0 and later.

### isActive

- **Field Type**: boolean
- **Description**: Indicates whether the actionable list definition is active (`true`) or not (`false`).
- **Default value**: `false`

### masterLabel

- **Field Type**: string
- **Description**: Required. The master label of the actionable list definition.

### objectName

- **Field Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: Required. The object for which the actionable list is created.
- **Default value**: `LifeScience`
- **Possible values**:

  - `Account`
  - `Asset`
  - `CareRequest`
  - `CareRequestItem`
  - `Case`
  - `Claim`
  - `ClinicalServiceRequest`
  - `Contact`
  - `HealthcareFacility`
  - `InsurancePolicy`
  - `Lead`
  - `MemberPlan`
  - `Opportunity`
  - `PersonLifeEvent`

### type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of the actionable list that can be built using the actionable list definition.
- **Possible values**:

  - `RetailStoreList`
  - `HealthcareProviderList`

## ActionableListDatasetColumn Fields

Represents the information about the columns in a dataset associated with an actionable list.

### dataDomain

- **Field Type**: DatasetColumnDataType (enumeration of type string)
- **Description**: The data domain that is mapped to the data type of the dataset column.
- **Possible values**:

  - `Dates`
  - `Dimensions`
  - `Measures`

### dataType

- **Field Type**: DatatableDataType (enumeration of type string)
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The data type of the dataset column in the actionable list. Available in API version 58.0 and later.
- **Possible values**:

  - `Boolean`
  - `Currency`
  - `Date`
  - `DateTime`
  - `Email`
  - `Location`
  - `Number`
  - `Percent`
  - `Phone`
  - `Text`
  - `Url`

### displayOrder

- **Field Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The order in which the actionable list dataset columns are displayed. Available in API version 58.0 and later.

### isDefault

- **Field Type**: boolean
- **Description**: Indicates whether the dataset column is added to the actionable list by default (`true`) or not (`false`).
- **Default value**: `false`

### isGroupedByListDefObj

- **Field Type**: boolean
- **Description**: Indicates whether the dataset column is grouped by the object defined in the actionable list definition (`true`) or not (`false`). Available in API version 59.0 and later.

### IsTypeAheadSearchEnabled

- **Field Type**: boolean
- **Description**: Indicates whether the type-ahead search for filters is enabled (`true`) or not (`false`). Available in API version 60.0 and later.

### objectName

- **Field Type**: string
- **Description**: The name of the object that's associated with the dataset column.
- **Possible values**:

  - `Account`
  - `Asset`
  - `CareRequest`
  - `CareRequestItem`
  - `Case`
  - `Claim`
  - `ClinicalServiceRequest`
  - `Contact`
  - `HealthcareFacility`
  - `InsurancePolicy`
  - `Lead`
  - `MemberPlan`
  - `Opportunity`
  - `PersonLifeEvent`

### sourceColumnApiName

- **Field Type**: string
- **Description**: The API name of the column in the source dataset.

### sourceFieldName

- **Field Type**: string
- **Description**: The name of the field in the object for which the actionable list dataset is created.

## ActionableListMemberStatus Fields

Represents the status and the corresponding status icon details of an individual actionable list member.

### iconName

- **Field Type**: string
- **Description**: The name of the icon that's mapped to the status.

### status

- **Field Type**: string
- **Description**: The status of the actionable list member.

## Declarative Metadata Sample Definition

The following is an example of a ActionableListDefinition component.



```xml

<?xml version="1.0" encoding="UTF-8"?>
<ActionableListDefinition
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<actionableListDatasetColumns>
		<isDefault>true</isDefault>
		<sourceFieldName>NewColumn1</sourceFieldName>
	</actionableListDatasetColumns>
	<actionableListDatasetColumns>
		<sourceColumnApiName>ApiName</sourceColumnApiName>
		<dataDomain>Dimensions</dataDomain>
		<isDefault>false</isDefault>
		<sourceFieldName>NewColumn2</sourceFieldName>
		<objectName>Account</objectName>
		<displayOrder>1</displayOrder>
		<dataType>Text</dataType>
	</actionableListDatasetColumns>
	<actionableListMemberStatuses>
		<iconName>NewMember1</iconName>
		<status>Active</status>
	</actionableListMemberStatuses>
	<isActive>true</isActive>
	<masterLabel>NewMember2</masterLabel>
	<objectName>Account</objectName>
	<isProtected>true</isProtected>
	<batchCalcJobDefinition>Test1</batchCalcJobDefinition>
	<datasetName>AccountDef</datasetName>
</ActionableListDefinition>

```

The following is an example `package.xml` that references the previous definition.



```xml

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>ActionableListDefinition</name>
   </types>
   <version>68.0</version>
</Package>

```



{% include "../../../../shared/partials/resource-wildcard-support-package.md" %}
