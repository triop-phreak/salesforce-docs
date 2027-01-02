---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d84d50205217585789bea287dbf3ef5773e18b95f468c851e415da1eb4cabe0b
title: CompliancePlcyClauseVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-complianceplcyclauseversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-complianceplcyclauseversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 560f5b6155e309f42f0c2c6aa83965793620d6b64a321e5abf3ed7766eea89f9
products:
  - Industry Solutions
---

# CompliancePlcyClauseVersion

Represents the version of the Compliance Policy Clause that tracks amendments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeSummary

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A summary of the changes made to the compliance policy version.

### ClauseText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The clause details of the compliance policy clause version.

### CompliancePolicyClauseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The compliance policy clause associated with the compliance policy clause version.

  This field is a relationship field.

- **Relationship Name**: CompliancePolicyClause
- **Relationship Type**: Master-detail
- **Refers To**: CompliancePolicyClause (the master object)

### ContentDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the policy clause version is AI generated.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Refers To**: ContentDocument

### EffectiveFrom

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the compliance policy version becomes effective.

### EffectiveTo

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date until when the compliance policy version remains effective.

### IsAiGenerated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:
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
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the compliance policy clause version.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the compliance policy clause version.
- **Possible values**:

  - `Active`
  - `Draft`
  - `Published`
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CompliancePlcyClauseVersionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [CompliancePlcyClauseVersionFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CompliancePlcyClauseVersionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
