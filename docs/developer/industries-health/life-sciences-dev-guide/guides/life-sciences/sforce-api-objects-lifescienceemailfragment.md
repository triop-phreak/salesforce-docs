---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0f00b164a9ebaaba4e1f27fd2a3f207805b01e9be67505ab93c71fdfc62c94f
title: LifeScienceEmailFragment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescienceemailfragment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescienceemailfragment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 559c13951ea3a413fe0a2cad05447064459afaba7f807d2a832b3c7f38ca8fc9
products:
  - Life Sciences
---

# LifeScienceEmailFragment

Represents a record of an email template fragment that a user selected and included in a sent life science email, capturing the content version at send time. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The content version record that stores the content of the fragment the user selected and inserted into the email.

  This field is a relationship field.

- **Relationship Name**: ContentVersion
- **Refers To**: ContentVersion

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LifeSciEmailTmplFragmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The fragment that the user selected and inserted into the email.

  This field is a relationship field.

- **Relationship Name**: LifeSciEmailTmplFragment
- **Refers To**: LifeSciEmailTmplFragment

### LifeScienceEmailId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The sent email that contains the fragment the user selected.

  This field is a relationship field.

- **Relationship Name**: LifeScienceEmail
- **Relationship Type**: Master-detail
- **Refers To**: LifeScienceEmail (the master object)

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An automatically generated unique identifier for the record.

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

- [LifeScienceEmailFragmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeScienceEmailFragmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
