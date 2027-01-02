---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4177c4b5538f97b74d5676e6419dc8cff63bd2f9c66f90c922af10553550ad68
title: SalesPlanDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesplandatasource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplandatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbeef906ac51f94a887bac274bb267e18cba26c8ded26ab53f2843747a41a3a7
products:
  - Salesforce Platform
---
# SalesPlanDataSource

Represents a data source configuration used in sales planning, defining the source object, field mappings, and field list that supply data for sales plans, along with metadata such as developer name, type, status, and namespace prefix.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Sales Planning must be enabled for the org.
- Sales Planning: Pilot access must be enabled for the org.
- Users can create, edit, or delete records when the Customize Application user permission is enabled.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. Check with your scrum team that all of these descriptions apply to your object.

### FieldMappings

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores the mapping configuration that associates source fields to their corresponding target fields in the sales plan data source.

### JobIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique identifier for the data ingestion or processing job associated with this sales plan data source record.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Sales Plan Data Source.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The label for this Sales Plan Data Source value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SourceFieldList

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Contains the list of fields from the source object that are included in the data extraction for this sales plan data source.

### SourceObjectName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. API name of the source object from which data is retrieved for the sales plan data source.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Categorizes the current processing or availability state of the sales plan data source.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Categorizes the kind of data source being used to supply data to the sales plan.

