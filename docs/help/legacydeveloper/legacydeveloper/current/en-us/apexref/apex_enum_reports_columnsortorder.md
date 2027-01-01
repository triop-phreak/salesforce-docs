---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 11a2c981e6054828794ad0b5aa0e9934b1b259a3279489e5ee35348ff8cfddea
title: ColumnSortOrder Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_reports_columnsortorder.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_columnsortorder.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1042a6adb858964e938d9a0da87dbd46d3b1a58d14f4d10a7225f3412d8f22
description: The Reports.ColumnSortOrder enum describes the order that the grouping column uses to sort data.
---
# ColumnSortOrder Enum

The Reports.ColumnSortOrder enum describes the order that the grouping column uses to sort data.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## Usage

The GroupingInfo.getColumnSortOrder() method returns a Reports.ColumnSortOrder enum value. The GroupingInfo.setColumnSortOrder() method takes the enum value as an argument.

## Enum Values

The following are the values of the Reports.ColumnSortOrder enum.

| Value | Description |
| --- | --- |
| ASCENDING | Sort data in ascending order (A–Z) |
| DESCENDING | Sort data in descending order (Z–A) |