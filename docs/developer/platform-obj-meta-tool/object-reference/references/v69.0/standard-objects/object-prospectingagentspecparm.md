---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e773c2dea996db6393d4c66ce2df5036ff6718d188be676e28c6da10eee5be8
title: ProspectingAgentSpecParm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prospectingagentspecparm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspecparm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 478f2d67dbc897aaae1fa860e97a7fd5d11b17e6d14e8a1fdadbb0ebc2f27ffb
products:
  - Salesforce Platform
---
# ProspectingAgentSpecParm

Stores runtime configuration parameters for a `ProspectingAgentSpec`. Each row represents one parameter keyed by type namespace and parameter name.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### ProspectingAgentSpecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A reference to the parent ProspectingAgentSpec.

ProspectingAgentSpec (the master object)
- **Relationship name:** ProspectingAgentSpec
- **Relationship type:** masterdetail
- **Refers to:** [ProspectingAgentSpec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspec.html)

### ProspectingAgentDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A reference to the parent ProspectingAgentDataSource. The parent field can determine available categories for the config parameter. When the value is null, the config applies to all sources.
- **Relationship name:** ProspectingAgentDataSource
- **Relationship type:** relationship
- **Refers to:** [ProspectingAgentDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentdatasource.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The category for this config parameter.
- **Possible values:**
  - **Automation**
  - **Governance**
  - **Ownership**
  - **Prompt**

### ParameterName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name for this config parameter.

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The config value. Can be in JSON or text format.

### DataType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The data type accepted for the configuration parameter’s value.
- **Possible values:**
  - **Boolean**
  - **Datetime**
  - **Dict**
  - **List**
  - **Number**
  - **String**

