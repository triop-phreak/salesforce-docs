---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f883cc8351e09c9fae47e0987d8069bc7fcae2aaa7e8c5bc9a731c78dcc78e5
title: ProspectingAgentRunAcctExec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prospectingagentrunacctexec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentrunacctexec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f82229cbd4f282a4f4367e9e69501fa0ba2047d3d66769e8fe9014f60e3c7f7
products:
  - Salesforce Platform
---
# ProspectingAgentRunAcctExec

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** AccountSource
- **Relationship type:** relationship
- **Refers to:** [ProspectingAgentDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentdatasource.html)

### AccountSourceIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort

### Enriched

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### ErrorMsg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ErrorType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### ExternalAccount

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### OutcomeSummary

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### RunId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** Run
- **Relationship type:** relationship
- **Refers to:** [ProspectingAgentRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentrun.html)

### SkipReason

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

