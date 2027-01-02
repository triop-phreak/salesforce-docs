---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b34bda39c77dcb537506ef5bd1b7db328984ba6a9a8efd5792dd6856ace6847
title: UpsertContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/upsertcontext/apex-class-datasource-upsertcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-upsertcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f175caaca761aebdcdcc661ba4fa422b271d900adecb042e6f12427db4c30cb
products:
  - Salesforce Platform
---

# UpsertContext Class

An instance of `UpsertContext` is passed to the `upsertRows()` method on your `Datasource.Connection` class. This class provides context information about the upsert request to the implementor of `upsertRows()`.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

The Apex Connector Framework creates the contet for operations. Context is comprised of parameters about the operations, which other methods can use. An instance of the `UpsertContext` class packages these parameters into an object that can be used when an `upsertRows()` operation is initiated.



-   **[UpsertContext Properties](#upsertcontext-properties)**  


## UpsertContext Properties

The following are properties for `UpsertContext`.

-   **[rows](#rows)**  


    List of rows corresponding to the external object records to upsert.

-   **[tableSelected](#tableselected)**  


    The name of the table to upsert rows in.


### rows

List of rows corresponding to the external object records to upsert.

#### Signature

`public List<Map<String,ANY>> rows {get; set;}`



#### Property Value

Type: List\<Map\<String,Object>>

### tableSelected

The name of the table to upsert rows in.

#### Signature

`public String tableSelected {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

