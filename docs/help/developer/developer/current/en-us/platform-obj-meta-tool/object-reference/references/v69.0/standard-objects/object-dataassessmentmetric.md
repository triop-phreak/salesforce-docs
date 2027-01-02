---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4ba3c6effd068cf2da1f845204d3e9a9f63f6a88b4b41d7ebf1be71c06bf66a
title: DataAssessmentMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dataassessmentmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efd02e8da2445897bc211ad6f64dbe448370c0c24d0ffd6a34f08bec771fc9cc
products:
  - Salesforce Platform
---

# DataAssessmentMetric

Represents a summary of statistics for fields matched and unmatched in your account records with Data.com account records.

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields will be removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An optional field used to name your record.

### NumDuplicates

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of duplicate records.

### NumMatched

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of matched records.

### NumMatchedDifferent

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records in your org matched with a Data.com record that have different fields.

### NumProcessed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records processed in the data assessment.

### NumTotal

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records available for data assessment processing.

### NumUnmatched

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records not matched.

