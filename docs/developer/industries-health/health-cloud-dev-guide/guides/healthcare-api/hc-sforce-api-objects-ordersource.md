---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c9b9a5a363e7749b6d394ce75c93e9064ae5561cca4f9d93b6a4c066c4f00c9
title: OrderSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-ordersource.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-ordersource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 513501b72b7e13972fc68b8bc02080ce5f4036f755ea3726163f32ea7f60369d
products:
  - Health
---

# OrderSource

Represents the source details of an order. This object captures the point of origin for an order and the subsequent action, ensuring full traceability for audit purposes and operational visibility across any organizational process. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Users must have the Manage Pricing and Billing permission set.

## Fields

### CareServiceVisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care service visit that’s associated with the work order.

  This field is a relationship field.

- **Relationship Name**: CareServiceVisit
- **Refers To**: CareServiceVisit

### Comment

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments associated with the order.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### OrderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the order associated with the source.

  This field is a relationship field.

- **Relationship Name**: Order
- **Relationship Type**: Master-detail
- **Refers To**: Order (the master object)

### ReasonType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The business reason for creating the order from the specified source.

### SourceReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the reference record used as the source for the order.

  This field is a polymorphic relationship field.

- **Relationship Name**: SourceReferenceRecord
- **Refers To**: WorkOrder

### WorkOrderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the work order associated with the order.

  This field is a relationship field.

- **Relationship Name**: WorkOrder
- **Refers To**: WorkOrder

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OrderSourceHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

- [OrderSourceShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)
