---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8b6cac5ba9b1b0ea7c98af4ae1769119e1fb5d9a33b38550823f9243cce5496
title: DecisionTableDatasetLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-decisiontabledatasetlink.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-decisiontabledatasetlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd1e559638dbbcce94652ee065eed9fc34bfcd12f308e37548baa2e8c72c95a
products:
  - Salesforce Platform
---

# DecisionTableDatasetLink

Represents the information about a dataset link associated with a decision table. In a dataset link, select an object for whose records, the decision table must provide an outcome.

**note:** Dataset links are supported only for Standard decision tables.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DecisionTableDatasetLink components have the suffix `.decisionTableDatasetLink` and are stored in the `decisionTableDatasetLinks` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

To use this metadata type, your Salesforce org must have the Loyalty Management or the Rebate Management license.

## Fields

### decisionTableName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the associated decision table.

### decisionTblDatasetParameters

- **Type:** [DecisionTblDatasetParameter[]](#decisiontbldatasetparameter-type)
- **Required:** No
- **Description:** Mapping between a decision table parameter and a field of the object selected in the dataset link.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the dataset link.

### isDefault

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a dataset link is the default dataset link for a decision table.

### setupName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the decision table dataset link, which appears in Setup.

### sourceObject

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the object being evaluated.

## DecisionTblDatasetParameter Type

### Fields

#### datasetFieldName

- **Type:** string
- **Required:** Yes

#### datasetSourceObject

- **Type:** string
- **Required:** Yes

#### fieldName

- **Type:** string
- **Required:** Yes

## DecisionTblDatasetParameters Type

Represents the mapping between a decision table parameter and a field of the object selected in the dataset link.

The mapping allows the decision table to know which object fields must be compared to the input-output fields of the decision table.

### Fields

#### datasetFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the dataset field whose value must be compared against an Input type decision table parameter when providing the outcome.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the decision table field that is selected as an input or output for the decision table dataset link.

## Declarative Metadata Sample Definition

The following is an example of a DecisionTableDatasetLink component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DecisionTableDatasetLink xmlns="http://soap.sforce.com/2006/04/metadata">
   <decisionTableName>Sample_DT</decisionTableName>
   <decisionTblDatasetParameters>
      <fieldName>IsDeleted</fieldName>
      <datasetFieldName>IsDeleted</datasetFieldName>
   </decisionTblDatasetParameters>
   <decisionTblDatasetParameters>
      <fieldName>LimitNumber</fieldName>
      <datasetFieldName>CallDurationInSeconds</datasetFieldName>
   </decisionTblDatasetParameters>
   <decisionTblDatasetParameters>
      <fieldName>Name</fieldName>
      <datasetFieldName>Subject</datasetFieldName>
   </decisionTblDatasetParameters>
   <description>DSL created for md-common tests</description>
   <isDefault>false</isDefault>
   <sourceObject>Task</sourceObject>
   <setupName>DSL Sample</setupName>
</DecisionTableDatasetLink>
```

The following is an example of a default DecisionTableDatasetLink component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DecisionTableDatasetLink xmlns="http://soap.sforce.com/2006/04/metadata">
   <decisionTableName>Sample_DT</decisionTableName>
   <isDefault>true</isDefault>
   <sourceObject>WorkBadgeDefinition</sourceObject>
   <setupName>Default DSL Sample</setupName>
</DecisionTableDatasetLink>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <fullName>Sample DT Package</fullName>
   <description>Package created for md-common tests</description>
   <types>
      <members>Sample_DT</members>
      <name>DecisionTable</name>
   </types>
   <types>
      <members>DSL_Sample</members>
      <members>Sample_DT_Default</members>
      <name>DecisionTableDatasetLink</name>
   </types>
   <version>51.0</version>
</Package>
```

