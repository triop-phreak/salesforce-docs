---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94120a618a6790e1f59925851c65d6d09eb0e90bf768a0d736030ab591f1c99a
title: CompliancePlcyCmplClVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-complianceplcycmplclver.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-complianceplcycmplclver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e6531f6e4e4ae2001d5af34c1a1d5147ebf42f17314a1f8f5049d9bad31415a
products:
  - Industry Solutions
---

# CompliancePlcyCmplClVer

Represents a junction between the Compliance Policy Version and Compliance Policy Clause Version objects. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompliancePlcyClauseVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The compliance policy clause version associated with the record.

  This field is a relationship field.

- **Relationship Name**: CompliancePlcyClauseVersion
- **Refers To**: CompliancePlcyClauseVersion

### CompliancePolicyVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The compliance policy version associated with the record.

  This field is a relationship field.

- **Relationship Name**: CompliancePolicyVersion
- **Relationship Type**: Master-detail
- **Refers To**: CompliancePolicyVersion (the master object)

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

### SequenceNumber

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The order position of a compliance policy clause version that's associated to a regulation version.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CompliancePlcyCmplClVerChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.
