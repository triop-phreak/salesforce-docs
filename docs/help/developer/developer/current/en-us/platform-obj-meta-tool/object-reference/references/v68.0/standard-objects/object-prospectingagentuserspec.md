---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a3505c09ec92228ed8a8edab05df7a91e5f28cd0ab704a7cb37410e56664e7
title: ProspectingAgentUserSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prospectingagentuserspec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentuserspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78f11aeede373faeafe0bf17941200f39e416c38b268870fb88d4c9c8b3369e5
products:
  - Salesforce Platform
---
# ProspectingAgentUserSpec

Represents a Prospecting Agent user specification.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### ProspectingAgentDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A reference to the parent ProspectingAgentDataSource. (Null means user specification is at the agent definition level.)
- **Relationship name:** ProspectingAgentDataSource
- **Relationship type:** relationship
- **Refers to:** [ProspectingAgentDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentdatasource.html)

### ProspectingAgentSpecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A reference to the parent ProspectingAgentSpecification.

ProspectingAgentSpec (the master object)
- **Relationship name:** ProspectingAgentSpec
- **Relationship type:** masterdetail
- **Refers to:** [ProspectingAgentSpec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspec.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID associated with the parent user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of user.
- **Possible values:**
  - **LibraryUser** — Library User
  - **LicensedRep** — Licensed Rep

