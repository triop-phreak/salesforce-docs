---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 355752105d72d53a28466a4548575bcbfb539549cab974127e6e9c2f88034ab1
title: DeleteContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/deletecontext/apex-class-datasource-deletecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-deletecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d794dc64e34e9f54e4e24c2035a7aedd41e156ef931824d43bb71120c2c03dc1
products:
  - Salesforce Platform
---

# DeleteContext Class

An instance of `DeleteContext` is passed to the `deleteRows()` method on your `Database.Connection` class. The class provides context information about the delete request to the implementor of `deleteRows()`.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

The Apex Connector Framework creates context for operations. Context is comprised of parameters about the operations, which other methods can use. An instance of the `DeleteContext` class packages these parameters into an object that can be used when a `deleteRows()` operation is initiated.



-   **[DeleteContext Properties](#deletecontext-properties)**  


## DeleteContext Properties

The following are properties for `DeleteContext`.

-   **[externalIds](#externalids)**  


    The external IDs of the rows representing external object records to delete.

-   **[tableSelected](#tableselected)**  


    The name of the table to delete rows from.


### externalIds

The external IDs of the rows representing external object records to delete.

#### Signature

`public List<String> externalIds {get; set;}`



#### Property Value

Type: List\<String>

### tableSelected

The name of the table to delete rows from.

#### Signature

`public String tableSelected {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

