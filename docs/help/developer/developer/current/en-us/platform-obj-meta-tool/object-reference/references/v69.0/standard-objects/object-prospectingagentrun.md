---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4df44d287b47abd8e3c58fe38ea8d39f48a5a8e49f4c0e39cc6a41031563a07
title: ProspectingAgentRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prospectingagentrun.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2045e61fa52f2ae00c55c0091ef44967e1d8204eba1d22bf041281a37c56710f
products:
  - Salesforce Platform
---
# ProspectingAgentRun

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ErrorType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### OutcomeSummary

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Priority

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### ProspectingAgentSpecId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ProspectingAgentSpec
- **Relationship type:** relationship
- **Refers to:** [ProspectingAgentSpec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspec.html)

### RunType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

