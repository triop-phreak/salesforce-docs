---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f901e25974601c30b18927b904ea9bc1529b3e5599d9a3e28e7d63a3dbbdae
title: CmplPlcyClCmplCtlVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplplcyclcmplctlver.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplplcyclcmplctlver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ab750e54e3df212efc5b5842ec75c42030465e7dfbb74e15aa6147c08519e5b
products:
  - Industry Solutions
---

# CmplPlcyClCmplCtlVer

Represents a junction between the Compliance Policy Clause Version and Compliance Control Version objects. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ComplianceControlVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The compliance control version associated with the record.

  This field is a relationship field.

- **Relationship Name**: ComplianceControlVersion
- **Refers To**: ComplianceControlVersion

### CompliancePlcyClauseVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The compliance policy clause version associated with the record.

  This field is a relationship field.

- **Relationship Name**: CompliancePlcyClauseVersion
- **Relationship Type**: Master-detail
- **Refers To**: CompliancePlcyClauseVersion (the master object)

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

- [CmplPlcyClCmplCtlVerChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
