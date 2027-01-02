---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50ecbc2e9e92c9d67f164b97efd816c35085b631edd54be08e9a7e7943f1d394
title: GroupingColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/groupingcolumn/apex-class-reports-groupingcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-groupingcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28409b2c47fd0e2c9eb61c6702b5837bd0b7a510bbc9907961e84f9b8bb7b3f0
products:
  - Salesforce Platform
---

# GroupingColumn Class

Contains methods for describing fields that are used for column grouping.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

The `GroupingColumn` class provides basic information about column grouping fields. The `GroupingInfo` class includes additional methods for describing and updating grouping fields.

## GroupingColumn Methods

The following are methods for `GroupingColumn`. All are instance methods.

-   **[getName()](#getname)**  


    Returns the unique API name of the field or bucket field that is used for column grouping.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the field that is used for column grouping.

-   **[getDataType()](#getdatatype)**  


    Returns the data type of the field that is used for column grouping.

-   **[getGroupingLevel()](#getgroupinglevel)**  


    Returns the level of grouping for the column.


### getName()

Returns the unique API name of the field or bucket field that is used for column grouping.

#### Syntax

`public String getName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the localized display name of the field that is used for column grouping.

#### Syntax

`public String getLabel()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDataType()

Returns the data type of the field that is used for column grouping.

#### Syntax

`public Reports.ColumnDataType getDataType()`

#### Return Value

Type: [Reports.ColumnDataType](https://developer.salesforce.com/docs/platform/apex-ref/references/columndatatype/apex-enum-reports-columndatatype.md)

### getGroupingLevel()

Returns the level of grouping for the column.

#### Syntax

`public Integer getGroupingLevel()`

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Usage

-   In a summary report, 0, 1, or 2 indicates grouping at the first, second, or third row level.
-   In a matrix report, 0 or 1 indicates grouping at the first or second row or column level.

