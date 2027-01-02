---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27d21eee22c7b3232a2de301ed2feb7eb9315b29eb05136d1dea436b6ba18aa8
title: ExpenseParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-expenseparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-expenseparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8d8fc6a575e788a634b3dbfe887369b1bdb0bf14ea2f767016755f50866fd2a
products:
  - Life Sciences
---

# ExpenseParticipant

Represents a junction between an expense and the person who incurred the expense. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: Required. The amount that the expense participant spent.

### ExpenseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the expense associated with the expense participant.

  This field is a relationship field.

- **Relationship Name**: Expense
- **Relationship Type**: Master-detail
- **Refers To**: Expense (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the expense participant.

### ParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of either the account, contact, or managed event participant associated with the expense participant.

  This field is a polymorphic relationship field.

- **Relationship Name**: Participant
- **Refers To**: Account, Contact, MngEventParticipant

### PrvdExpenseSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the expense system linked to the health care provider.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ExpenseParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ExpenseParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
