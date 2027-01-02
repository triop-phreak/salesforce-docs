---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16a64a4365fbad28e3a39c1d5af3e7796550c4e4715cbe250a4b0b87b9ca04c7
title: ProspectingAgentDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prospectingagentdatasource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentdatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8e02e88c320f02a35b4bfa73f8b2d7f95320914c85f02722cbf98984ba7371d
products:
  - Salesforce Platform
---
# ProspectingAgentDataSource

Represents a Prospecting Agent data source.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The priority value for the source. A lower number indicates a higher priority.

### ProspectingAgentSpecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A reference to the parent ProspectingAgentSpecification.

ProspectingAgentSpec (the master object)
- **Relationship name:** ProspectingAgentSpec
- **Relationship type:** masterdetail
- **Refers to:** [ProspectingAgentSpec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspec.html)

### SourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID associated with the Salesforce report this agent is using to generate prospects. If the agent is not using a Salesforce report, this value is null.
- **Relationship name:** Source
- **Relationship type:** relationship
- **Refers to:** [Report](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.html)

### SourceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The category of the source the agent is referencing.
- **Possible values:**
  - **Report**
  - **ZoomInfo**

