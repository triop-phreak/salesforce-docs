---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa3bc3964180e6af548dd09d029930201b87bbb5ca595826b280e7c809f5b930
title: DetailColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/detailcolumn/apex-class-reports-detailcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-detailcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 585f59e3c85bf23a118b5de05ce936db7cd1edb84cf46e6ec8f42b3c6ab8f586
products:
  - Salesforce Platform
---

# DetailColumn Class

Contains methods for describing fields that contain detailed data. Detailed data fields are also listed in the report metadata.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## DetailColumn Instance Methods

The following are instance methods for `DetailColumn`. All are instance methods.

-   **[getName()](#getname)**  


    Returns the unique API name of the detail column field.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of a standard field, the ID of a custom field, or the API name of a bucket field that has detailed data.

-   **[getDataType()](#getdatatype)**  


    Returns the data type of a detail column field.


### getName()

Returns the unique API name of the detail column field.

#### Syntax

`public String getName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the localized display name of a standard field, the ID of a custom field, or the API name of a bucket field that has detailed data.

#### Syntax

`public String getLabel()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDataType()

Returns the data type of a detail column field.

#### Syntax

`public Reports.ColumnDataType getDataType()`

#### Return Value

Type: [Reports.ColumnDataType](https://developer.salesforce.com/docs/platform/apex-ref/references/columndatatype/apex-enum-reports-columndatatype.md)

