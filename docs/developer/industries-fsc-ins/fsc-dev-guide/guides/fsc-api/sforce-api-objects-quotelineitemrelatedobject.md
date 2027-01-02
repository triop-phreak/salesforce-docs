---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 941830baec958fa40c89e55934d38bfa5a39f84a6173b47772480b034d50e057
title: QuoteLineItemRelatedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-quotelineitemrelatedobject.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-quotelineitemrelatedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be1b37a82f0c12d382fbb81140f500022ad97285e2aed02effd615faac6f67d9
products:
  - Financial Services
---

# QuoteLineItemRelatedObject

Represents the junction between a Quote Line Item and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on the Quote LIne Item This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the quote line item related object record.

### QuoteLineItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The quote line item associated with the record of the related object.

  This field is a relationship field.

- **Relationship Name**: QuoteLineItem
- **Relationship Type**: Master-detail
- **Refers To**: QuoteLineItem (the master object)

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The identifier of the record that's used to get the details of the quote line item.

### RelatedRecordObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The name of the object associated with the related record.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: The name of the object associated with the related record.
- **Possible values**:

  - `ExtendedAttribute`
  - `ReferenceRecord`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [QuoteLineItemRelatedObjectChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [QuoteLineItemRelatedObjectHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
