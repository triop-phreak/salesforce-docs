---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d9979a3482435b8a736940b11c179de446d9f470de2abe5e68102952846f982
title: LifeSciEmailTmplRelaFrgmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciemailtmplrelafrgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciemailtmplrelafrgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 871107b7d987814a685f312a0c0cf8f55d4031739247ade1fb51152009d99901
products:
  - Life Sciences
---

# LifeSciEmailTmplRelaFrgmt

Represents the connectors that link email templates and fragments together. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LifeSciEmailTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. Indicates which life science email template is associated with the record.

  This field is a relationship field.

- **Relationship Name**: LifeSciEmailTemplate
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciEmailTemplate (the detail object)

### LifeSciEmailTmplFragmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. Indicates which life science email template fragment is associated with the record.

  This field is a relationship field.

- **Relationship Name**: LifeSciEmailTmplFragment
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciEmailTmplFragment (the master object)

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Required. An automatically generated unique identifier for the record in the format ETF-{0000000000}.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciEmailTmplRelaFrgmtChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [LifeSciEmailTmplRelaFrgmtFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciEmailTmplRelaFrgmtHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
