---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4304d16ceb9dcbba17ab1e951c657f72befce51ea279bcd33e6387d9483673e
title: Filter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/filter/apex-class-datasource-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3af5160c413cd150add6eb4a23f922d4e3aeb0dd615709cd13e73a73bfcf327f
products:
  - Salesforce Platform
---

# Filter Class

Represents a `WHERE` clause in a SOSL or SOQL query.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

Compound types require child filters. Specifically, the `subfilters` property can’t be null if the `type` property is `NOT_`, `AND_`, or `OR_`.



-   **[Filter Properties](#filter-properties)**  


## Filter Properties

The following are properties for `Filter`.

-   **[columnName](#columnname)**  


    Name of the column that’s being evaluated in a simple comparative type of filter.

-   **[columnValue](#columnvalue)**  


    Value that the filter compares records against in a simple comparative type of filter.

-   **[subfilters](#subfilters)**  


    List of subfilters for compound filter types, such as `NOT_`, `AND_`, and `OR_`.

-   **[tableName](#tablename)**  


    Name of the table whose column is being evaluated in a simple comparative type of filter.

-   **[type](#type)**  


    Type of filter operation that limits the returned data.


### columnName

Name of the column that’s being evaluated in a simple comparative type of filter.

#### Signature

`public String columnName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### columnValue

Value that the filter compares records against in a simple comparative type of filter.

#### Signature

`public Object columnValue {get; set;}`



#### Property Value

Type: Object

### subfilters

List of subfilters for compound filter types, such as `NOT_`, `AND_`, and `OR_`.

#### Signature

`public List<DataSource.Filter> subfilters {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[DataSource.Filter](#filter-class)>

### tableName

Name of the table whose column is being evaluated in a simple comparative type of filter.

#### Signature

`public String tableName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### type

Type of filter operation that limits the returned data.

#### Signature

`public DataSource.FilterType type {get; set;}`



#### Property Value

Type: [DataSource.FilterType](https://developer.salesforce.com/docs/platform/apex-ref/references/filtertype/apex-enum-datasource-filtertype.md)

