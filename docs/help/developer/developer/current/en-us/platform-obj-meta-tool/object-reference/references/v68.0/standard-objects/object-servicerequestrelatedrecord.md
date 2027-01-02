---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db27944dc096b26a6dd47d0d61d1581135fb8efdf01a0aa8c43c570ccb376f6
title: ServiceRequestRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicerequestrelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequestrelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c62dfdf0156b00af1e873b499c632ebab0b8e4fa5163e8262ec6f504d279b728
products:
  - Salesforce Platform
---
# ServiceRequestRelatedRecord

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Service Request Related Record.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### RelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ServiceRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ServiceRequest
- **Relationship type:** relationship
- **Refers to:** [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceRequestRelatedRecordHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceRequestRelatedRecordFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

