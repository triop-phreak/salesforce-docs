---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65695acb9b4afb38836835a998ca31f2049375eb9f251a6b993708b674466965
title: CollectionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/collections/sforce-api-objects-collectionplanitem.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-collectionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7d094d2104a8feee8ab3f3fc176148a9f0bdfe7ef2f5af3449f29aaf3e32991
products:
  - Industry Solutions
---

# CollectionPlanItem

Represents an instance of a collection plan. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CollectionPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the parent collection plan associated with the collection plan item record.

  This field is a relationship field.

- **Relationship Name**: CollectionPlan
- **Relationship Type**: Master-detail
- **Refers To**: CollectionPlan (the master object)

### FinancialAccountStatementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Financial account statement associated with the collection plan item record.

  This field is a relationship field.

- **Relationship Name**: FinancialAccountStatement
- **Refers To**: FinancialAccountStatement

### Invoice

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The invoice associated with the collection plan item record.

  This field is a relationship field.

- **Relationship Name**: Invoice
- **Refers To**: Invoice

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and \<parmname\>LastReferenceDate\</parmname\> is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the collection plan item record.

### SourceSystemRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The unique identifier of the collection plan item in an external system.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the collection plan item, such as new, pending, paid, and closed.
- **Possible values**:

  - `New`
  - Paid
  - `Pending`
  - `Closed`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CollectionPlanItemChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.


- [CollectionPlanItemHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


