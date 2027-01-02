---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd4d2c2eedeb31a5dd4310fdfda313c0d658f889bae78ef9c640655e9df744ed
title: BusOperProcCmplPlcyClVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-busoperproccmplplcyclver.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-busoperproccmplplcyclver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87453ef4ea9834c6f22c819ab21802a8d6cb2d5a37d03e85693b801adb42876
products:
  - Industry Solutions
---

# BusOperProcCmplPlcyClVer

Represents a junction between the Business Operations Process and Compliance Policy Clause Version objects. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessOperationsProcessId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The business operations process associated with the record.

  This field is a relationship field.

- **Relationship Name**: BusinessOperationsProcess
- **Relationship Type**: Master-detail
- **Refers To**: BusinessOperationsProcess (the master object)

### CompliancePlcyClauseVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The compliance policy clause version associated with the record.

  This field is a relationship field.

- **Relationship Name**: CompliancePlcyClauseVersion
- **Refers To**: CompliancePlcyClauseVersion

### IsAiGenerated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the record was created by using impact analysis.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name for the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BusOperProcCmplPlcyClVerChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
