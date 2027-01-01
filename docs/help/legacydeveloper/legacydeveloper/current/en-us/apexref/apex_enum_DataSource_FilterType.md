---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 83bacf4cd513eaf0f301c75ff8798c692b57fde04998e7aca9c8f110bae6b6f7
title: FilterType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_DataSource_FilterType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_DataSource_FilterType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17e9b7d152557a418d68580a107d84671a8b0253ab49a4fff027040c98ff7b37
description: Referenced by the type property on a DataSource.Filter.
---
# FilterType Enum

Referenced by the type property on a DataSource.Filter.

## Usage

Determines how to limit the returned data.

## Enum Values

The following are the values of the DataSource.FilterType enum.

| Value | Description |
| --- | --- |
| AND\_ | This compound filter type returns all rows that match all the subfilters. |
| CONTAINS | Simple comparative filter type. |
| ENDS\_WITH | Simple comparative filter type. |
| EQUALS | Simple comparative filter type. |
| GREATER\_THAN | Simple comparative filter type. |
| GREATER\_THAN\_OR\_EQUAL\_TO | Simple comparative filter type. |
| LESS\_THAN | Simple comparative filter type. |
| LESS\_THAN\_OR\_EQUAL\_TO | Simple comparative filter type. |
| LIKE\_ | Simple comparative filter type. |
| NOT\_ | This compound filter type returns the rows that don’t match the subfilter. |
| NOT\_EQUALS | Simple comparative filter type. |
| OR\_ | This compound filter type returns all rows that match any of the subfilters. |
| STARTS\_WITH | Simple comparative filter type. |