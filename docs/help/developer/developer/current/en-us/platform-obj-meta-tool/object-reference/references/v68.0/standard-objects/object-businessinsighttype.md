---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 485bf81026585184f896b557e299caf8c8a74ad2d70ca203e38c849c480949b8
title: BusinessInsightType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-businessinsighttype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessinsighttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43db15660e26b992f9d9f272c5fdd6293ad0c9875ea8fba51a8ca836c0f7d9f8
products:
  - Salesforce Platform
---
# BusinessInsightType

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### DataSourceConfig

- **Type:** textarea
- **Properties:** Nillable

### Description

- **Type:** string
- **Properties:** Filter, Group, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### FilterCriteria

- **Type:** textarea
- **Properties:** Nillable

### InsightLlmConfig

- **Type:** textarea
- **Properties:** Nillable

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort

### IsCustom

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the Business Insight Type.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this Business Insight Type value. This display value is the internal label that doesn't get translated.

### ObjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### ParentInsightId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ParentInsight
- **Relationship type:** relationship
- **Refers to:** [BusinessInsightType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessinsighttype.html)

### SeverityConfig

- **Type:** textarea
- **Properties:** Nillable

### TriggerConfig

- **Type:** textarea
- **Properties:** Nillable

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

