---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a8b8cb869b2cb24218d86bb4b579b097abf7880eb039d1ba321f1f7d0b30e94
title: CompliancePolicyClause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-compliancepolicyclause.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancepolicyclause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc39a66d458fc61fcea324279c9da8a5851efa527c25a5d7b53e5e907b4cc389
products:
  - Industry Solutions
---

# CompliancePolicyClause

Represents the information related to a Compliance Policy outlining specific requirements or sections. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The additional information about the clause.

### CompliancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The compliance policy associated with the compliance policy clause.

  This field is a relationship field.

- **Relationship Name**: CompliancePolicy
- **Relationship Type**: Master-detail
- **Refers To**: CompliancePolicy (the master object)

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the compliance policy clause.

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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the compliance policy clause.

### ParentCompliancePlcyClId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent compliance policy clause associated with the compliance policy clause.

  This field is a relationship field.

- **Relationship Name**: ParentCompliancePlcyCl
- **Refers To**: CompliancePolicyClause

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CompliancePolicyClauseChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [CompliancePolicyClauseFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CompliancePolicyClauseHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
