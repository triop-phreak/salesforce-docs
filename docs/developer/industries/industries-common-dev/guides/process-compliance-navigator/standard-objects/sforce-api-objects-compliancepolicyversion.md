---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0a001a3475d69f2c129924b225bb0c549911824cfe0c082934e01355bc2e8c5
title: CompliancePolicyVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-compliancepolicyversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancepolicyversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc300119c861ec685d29c5c2335f925828ada7a462d03d0fcda89178a15cc20d
products:
  - Industry Solutions
---

# CompliancePolicyVersion

Represents the version of the Compliance Policy that tracks amendments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeSummary

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A summary of the changes made to the compliance policy version.

### CompliancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The compliance policy associated with the compliance policy version.

  This field is a relationship field.

- **Relationship Name**: CompliancePolicy
- **Relationship Type**: Master-detail
- **Refers To**: CompliancePolicy (the master object)

### EffectiveFrom

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the compliance policy version becomes effective.

### EffectiveTo

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date until when the compliance policy version remains effective.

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
- **Description**: The name of the compliance policy version.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ReferenceDocumentList

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The URLs to the supporting documents for the version.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the compliance policy version.
- **Possible values**:

  - `Active`
  - `Draft`
  - `Published`
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CompliancePolicyVersionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [CompliancePolicyVersionFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CompliancePolicyVersionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [CompliancePolicyVersionShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
