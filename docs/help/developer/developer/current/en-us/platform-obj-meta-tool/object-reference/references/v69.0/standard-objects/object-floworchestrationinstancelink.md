---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c376fb1d2d9b86505840742a7836c9ea56c7e2b70f1d756f5186795e762fa263
title: FlowOrchestrationInstanceLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-floworchestrationinstancelink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstancelink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 350765e404ed3c94aceb522aa2af3a282383deb4c76dd76331e8acf73c13b2f5
products:
  - Salesforce Platform
---
# FlowOrchestrationInstanceLink

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### FlowOrchestrationInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** FlowOrchestrationInstance
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestrationInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Orchestration Run Link.

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ReferenceRecord
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

