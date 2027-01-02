---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c26b4c54acfc919bafecf43dda964aacda91507ffa43a853915e7cb546b9356a
title: ActionableListDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-actionablelistdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionablelistdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c1e7b58b961fe82249eac6fa9fb78e85bf413566d58abe732dc58bd43a61b4c
products:
  - Salesforce Platform
---
# ActionableListDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActionableListDefinition components are stored in the **actionableListDefinitions** directory. Files use the **.actionableListDefinition** file extension.

## Fields

### actionableListDatasetColumns

- **Type:** [ActionableListDatasetColumn[]](#actionablelistdatasetcolumn-type)
- **Required:** No

### actionableListMemberStatuses

- **Type:** [ActionableListMemberStatus[]](#actionablelistmemberstatus-type)
- **Required:** No

### batchCalcJobDefinition

- **Type:** string
- **Required:** No

### datasetName

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### edgeMart

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### objectName

- **Type:** string
- **Required:** Yes

### sourceObjectFieldName

- **Type:** string
- **Required:** No

### sourceObjectName

- **Type:** string
- **Required:** No

### sourceType

- **Type:** ActionableListSourceType (enumeration of type string)
- **Required:** No

### type

- **Type:** ActionableListType (enumeration of type string)
- **Required:** No

## ActionableListDatasetColumn Type

### Fields

#### dataDomain

- **Type:** DatasetColumnDataType (enumeration of type string)
- **Required:** No

#### dataType

- **Type:** DatatableDataType (enumeration of type string)
- **Required:** No

#### displayOrder

- **Type:** int
- **Required:** No

#### isDefault

- **Type:** boolean
- **Required:** No

#### isGroupedByListDefObj

- **Type:** boolean
- **Required:** No

#### isTypeAheadSearchEnabled

- **Type:** boolean
- **Required:** No

#### objectName

- **Type:** string
- **Required:** No

#### sourceColumnApiName

- **Type:** string
- **Required:** No

#### sourceFieldName

- **Type:** string
- **Required:** No

## ActionableListMemberStatus Type

### Fields

#### iconName

- **Type:** string
- **Required:** No

#### status

- **Type:** string
- **Required:** No

