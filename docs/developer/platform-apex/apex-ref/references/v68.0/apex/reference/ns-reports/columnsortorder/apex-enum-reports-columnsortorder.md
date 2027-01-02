---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c45974e50725e702383588a7d10bca6c5b5dda8e86206f933ff724ff0b21db7b
title: ColumnSortOrder Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/columnsortorder/apex-enum-reports-columnsortorder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-columnsortorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc5f42da66904481d171454642d54ee5c6c26ad9517e02e376db666655004d47
products:
  - Salesforce Platform
---

# ColumnSortOrder Enum

The `Reports.ColumnSortOrder` enum describes the order that the grouping column uses to sort data.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

The `GroupingInfo.getColumnSortOrder()` method returns a `Reports.ColumnSortOrder` enum value. The `GroupingInfo.setColumnSortOrder()` method takes the enum value as an argument.

## Enum Values

The following are the values of the `Reports.ColumnSortOrder` enum.

|Value|Description|
|-----|-----------|
|`ASCENDING`|Sort data in ascending order (A–Z)|
|`DESCENDING`|Sort data in descending order (Z–A)|

