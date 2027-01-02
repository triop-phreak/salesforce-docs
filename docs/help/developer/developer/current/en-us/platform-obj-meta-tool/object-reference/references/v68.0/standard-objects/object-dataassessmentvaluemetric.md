---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e71c061a7550eab973aaf44e86b58b8f872a244df787192014192e85433c5d03
title: DataAssessmentValueMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dataassessmentvaluemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentvaluemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4abf45b501f249eceb6bfe73922811c85f983df46a211503c7e5c62ace5164c7
products:
  - Salesforce Platform
---
# DataAssessmentValueMetric

Summarizes the number of fields matched for your account records with Data.com account records.

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields will be removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

- **Child Relationships**: DataAssessmentValueMetric is a child of [DataAssessementFieldMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentfieldmetric.md).

## Fields

### DataAssessmentFieldMetricId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A unique number that identifies the parent [DataAssessementFieldMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentfieldmetric.md) record.

This is a relationship field.
- **Relationship name:** DataAssessmentFieldMetric
- **Relationship type:** masterdetail
- **Refers to:** [DataAssessmentFieldMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentfieldmetric.html)

### FieldValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value in the matched field.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An optional field used to name your record.

### ValueCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times this value appears in this field.

