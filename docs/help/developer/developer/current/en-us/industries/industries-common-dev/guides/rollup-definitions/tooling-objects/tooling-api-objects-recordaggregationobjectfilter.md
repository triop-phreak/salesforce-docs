---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: affcf509c7980886c956e4746f89cbf1024d0f8679f72d9fc824ca39bd6f0e1d
title: RecordAggregationObjectFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/tooling-objects/tooling-api-objects-recordaggregationobjectfilter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationobjectfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b6d1e2c7cbf4e772334c97abb0d8f3a04e4d865b07edd54f5176ffafd796136
products:
  - Industry Solutions
---

# RecordAggregationObjectFilter

Represents a filter that is applied to the records of an object in the record aggregation join sequence. This object is available in API version 60.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, you must have the Record Aggregation permission set license and the Record Aggregation Access permission.

## Fields

### AssociatedObjectField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: API name of the associated object's field whose value is used to filter the object's records. The associated object is specified in the record aggregation object.

### Operator

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Operator used in the filter expression.
- **Possible values**:

  - `Contains`
  - `Equals`
  - `GreaterThan`
  - `GreaterThanOrEquals`
  - `In`
  - `LessThan`
  - `LessThanOrEquals`
  - `NotEquals`
  - `NotIn`

### RecordAggregationObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The record aggregation object with which this record aggregation object filter is associated.

  This field is a relationship field.

- **Relationship Name**: RecordAggregationObject
- **Relationship Type**: Lookup
- **Refers To**: RecordAggregationObject

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Sequence number of this record aggregation object filter.

### Value

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Reference value with which the designated field's values are compared when the filter is applied on the associated object's records.
