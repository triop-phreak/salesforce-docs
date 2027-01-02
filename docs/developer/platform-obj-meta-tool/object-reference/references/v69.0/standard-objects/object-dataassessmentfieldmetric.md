---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db1ae3ea6c3735b32da09fc1672378fa6ad61a919b86efdcb30a9d52f822fc92
title: DataAssessmentFieldMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dataassessmentfieldmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentfieldmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37123967992d5b5dcf71844d15d6be8d0805cc5062c59984a003181277c6ba99
products:
  - Salesforce Platform
---

# DataAssessmentFieldMetric

Represents summary statistics for matched, blank, and differing fields in account records of an org compared to records in Data.com.

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields will be removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

- **Child Relationships**: DataAssessmentFieldMetric is a child object of [DataAssessmentMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentmetric.md) object.

## Fields

### DataAssessmentMetricId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A unique number that identifies the parent [DataAssessmentMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentmetric.md) record.

This is a relationship field.
- **Relationship name:** DataAssessmentMetric
- **Relationship type:** masterdetail
- **Refers to:** [DataAssessmentMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentmetric.html)

### FieldName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the assessed field.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An optional field used to name your record.

### NumMatchedBlanks

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of matched records that contain blank fields.

### NumMatchedDifferent

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of matched records that have a different value for this field.

### NumMatchedInSync

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of matched records that have the same value for this field.

### NumUnmatchedBlanks

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unmatched records that contain blank fields.

