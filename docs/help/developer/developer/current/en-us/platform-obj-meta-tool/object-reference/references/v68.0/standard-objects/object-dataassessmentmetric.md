---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 788c09652528d2a66809e05a23cc0251babc369312f8936be10c8211d3623a2e
title: DataAssessmentMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dataassessmentmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassessmentmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23accc96f9130e38c6430d8cdd6fb483fb828f24a5d38847da147cb5ddbf4cf0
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

