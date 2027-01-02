---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69811f34f1e73bde21c131bc991837ad2fe730e679d6abf80ef78a24a4917151
title: RecordAggregationJoinCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/tooling-objects/tooling-api-objects-recordaggregationjoincondition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationjoincondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2660a2f36dde5a6e6e995c027a11a46835f8c34ea56be7ef18f7cf847451b313
products:
  - Industry Solutions
---

# RecordAggregationJoinCondition

Represents a condition in a join between two record aggregation objects. This object is available in API version 59.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, you must have the Record Aggregation permission set license and the Record Aggregation Access permission.

## Fields

### JoinField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The API name of the field on the record aggregation object's associated object that is used in the join condition.

### NavigationSequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The sequence number corresponding to this join in the join sequence from the object to which the data is aggregated to the object that contains the data being aggregated.

### RecordAggregationObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The record aggregation object with which this record aggregation join condition is associated.

  This field is a relationship field.

- **Relationship Name**: RecordAggregationObject
- **Relationship Type**: Lookup
- **Refers To**: RecordAggregationObject

### RelatedJoinField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The API name of the field on the related record aggregation object's associated object that is used in the join condition.

### RelatedRecordAggrObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The second record aggregation object in the join condition.

  This field is a relationship field.

- **Relationship Name**: RelatedRecordAggrObject
- **Relationship Type**: Lookup
- **Refers To**: RecordAggregationObject

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of this record aggregation join in the join path from the object to which the data is aggregated to the object that contains the data being aggregated.
- **Possible values**:

  - `AggregateFrom`
  - `AggregateTo`
  - `Intermediate`
