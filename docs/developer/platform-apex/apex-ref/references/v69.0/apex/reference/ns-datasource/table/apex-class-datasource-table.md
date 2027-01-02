---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b0aae5b487e3ce55f406bf545810f0a14c6f7ea93a585da5b26250852923433
title: Table Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/table/apex-class-datasource-table.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8380c15a4779d29a5a532fb136ad7ae379650e8535a3f06911a9d9b45553b891
products:
  - Salesforce Platform
---

# Table Class

Describes a table on an external system that the Salesforce Connect custom adapter connects to. This class extends the `DataSourceUtil` class and inherits its methods.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

A list of table metadata is provided by the `DataSource.Connection` class when the `sync()` method is invoked. Each table can become an external object in Salesforce.

The metadata is stored in Salesforce. Updating the Apex code to return new or updated values for the table metadata doesn’t automatically update the stored metadata in Salesforce.



-   **[Table Properties](#table-properties)**  

-   **[Table Methods](#table-methods)**  


## Table Properties

The following are properties for `Table`.

-   **[columns](#columns)**  


    List of table columns.

-   **[description](#description)**  


    Description of what the table represents.

-   **[labelPlural](#labelplural)**  


    Plural form of the user-friendly name for the table. The `labelPlural` becomes the object’s plural label in the Salesforce user interface.

-   **[labelSingular](#labelsingular)**  


    Singular form of the user-friendly name for the table. The `labelSingular` becomes the object label in the Salesforce user interface. We recommend that you make object labels unique across all standard, custom, and external objects in the org.

-   **[name](#name)**  


    Name of the table on the external system.

-   **[nameColumn](#namecolumn)**  


    Name of the table column that becomes the name field of the external object when the administrator syncs the table.


### columns

List of table columns.

#### Signature

`public List<DataSource.Column> columns {get; set;}`



#### Property Value

Type: List\<[DataSource.Column](https://developer.salesforce.com/docs/platform/apex-ref/references/column/apex-class-datasource-column.md#column-class)>

### description

Description of what the table represents.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### labelPlural

Plural form of the user-friendly name for the table. The `labelPlural` becomes the object’s plural label in the Salesforce user interface.

#### Signature

`public String labelPlural {get; set;}`


```apex
DataSource.Table, labelPlural
```

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### labelSingular

Singular form of the user-friendly name for the table. The `labelSingular` becomes the object label in the Salesforce user interface. We recommend that you make object labels unique across all standard, custom, and external objects in the org.

#### Signature

`public String labelSingular {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### name

Name of the table on the external system.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### nameColumn

Name of the table column that becomes the name field of the external object when the administrator syncs the table.

#### Signature

`public String nameColumn {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## Table Methods

The following are methods for `Table`.

-   **[get(name, labelSingular, labelPlural, description, nameColumn, columns)](#getname-labelsingular-labelplural-description-namecolumn-columns)**  


    Returns the table metadata with the specified parameter values.

-   **[get(name, nameColumn, columns)](#getname-namecolumn-columns)**  


    Returns the table metadata with the specified parameter values, using the name for the labels and description.


### get(name, labelSingular, labelPlural, description, nameColumn, columns)

Returns the table metadata with the specified parameter values.

#### Signature

`public static DataSource.Table get(String name, String labelSingular, String labelPlural, String description, String nameColumn, List<DataSource.Column> columns)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the external table.

-   **_labelSingular_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Singular form of the user-friendly name for the table. The `labelSingular` becomes the object label in the Salesforce user interface.

-   **_labelPlural_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Plural form of the user-friendly name for the table. The `labelPlural` becomes the object’s plural label in the Salesforce user interface.

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Description of the external table.

-   **_nameColumn_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the table column that becomes the name field of the external object when the administrator syncs the table.

-   **_columns_**:

    Type: List\<[DataSource.Column](https://developer.salesforce.com/docs/platform/apex-ref/references/column/apex-class-datasource-column.md#column-class)\>

    List of table columns.


#### Return Value

Type: [DataSource.Table](#table-class)

### get(name, nameColumn, columns)

Returns the table metadata with the specified parameter values, using the name for the labels and description.

#### Signature

`public static DataSource.Table get(String name, String nameColumn, List<DataSource.Column> columns)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the external table.

-   **_nameColumn_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the table column that becomes the name field of the external object when the administrator syncs the table.

-   **_columns_**:

    Type: List\<[DataSource.Column](https://developer.salesforce.com/docs/platform/apex-ref/references/column/apex-class-datasource-column.md#column-class)\>

    List of table columns.


#### Return Value

Type: [DataSource.Table](#table-class)

The returned table metadata has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|labelSingular|_name_|
|labelPlural|_name_|
|description|_name_|
|nameColumn|_nameColumn_|
|columns|_columns_|

