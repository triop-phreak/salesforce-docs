---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e5d2cdeb76737c6ac76ac69bde73caeee612a84df5ba63efab1c08673b21aab
title: ComplaintCase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-complaintcase.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-complaintcase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f41f351dbb9bac5c6b23347df7883b838a6bcaf9970efb88ad1f1b8e1173bebd
products:
  - Salesforce Platform
---
# ComplaintCase

Represents the association between an HR complaint and a case.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the Case record associated with this complaint for tracking investigation and resolution activities.

This field is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated unique identifier for the complaint case record.

### PublicComplaintId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the PublicComplaint record linked to this case.

This field is a relationship field.
- **Relationship name:** PublicComplaint
- **Relationship type:** relationship
- **Refers to:** [PublicComplaint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-publiccomplaint.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ComplaintCaseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ComplaintCaseFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ComplaintCaseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ComplaintCaseOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ComplaintCaseShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

