---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17ca824094a79715445e8efec4da66b82d974f236d3db33df7e7a7009b606828
title: BatchProcessJobDefView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/sforce-api-objects-batchprocessjobdefview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchprocessjobdefview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ce698bf4bc5229637a175bf963e0ea5c0562f867909fe80d7eedddb3440283
products:
  - Industry Solutions
---

# BatchProcessJobDefView

Represents the details of a Batch Job definition. The definition can also be file-based definitions that are available in your Salesforce org. This object is available in API version 51.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules

To know the permissions needed to access this view, See [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### DurableId

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. Simplify queries by using this field instead of making multiple queries.

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the definition is active.

### Label

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The label of the Batch Job definition.

### Name

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the Batch Job definition.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix\_\_componentName notation. The namespace prefix can have one of the following values:

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### ProcessDefinition

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The name of the process group for the batch process job definition.

### ProcessGroup

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The team or group for which the definition processes records.

### SourceObjectName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The API name of the object whose records are processed.

### Type

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The type of process for which the Batch Management job processes records.

  This field is available in API version 55.0 and later.

- **Possible values**:

  - `Flow`
  - `LoyaltyProgramProcess`

### TypeInstance

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The API name of the process that's processed by the Batch Job definition.
