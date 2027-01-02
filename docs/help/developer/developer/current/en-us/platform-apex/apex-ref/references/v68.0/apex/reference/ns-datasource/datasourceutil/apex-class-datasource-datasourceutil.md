---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa0a134ca1baf2e64b20f95218983946d6e2bfc360c0443838db4b9c189bcd90
title: DataSourceUtil Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/datasourceutil/apex-class-datasource-datasourceutil.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-datasourceutil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba7753b859e3aa29cedfe7f90920b7b590b13f8445736a9e9c00533fa231c7a
products:
  - Salesforce Platform
---

# DataSourceUtil Class

Parent class for the `DataSource.Provider`, `DataSource.Connection`, `DataSource.Table`, and `DataSource.Column` classes.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[DataSourceUtil Methods](#datasourceutil-methods)**  


## DataSourceUtil Methods

The following are methods for `DataSourceUtil`.

-   **[logWarning(message)](#logwarningmessage)**  


    Logs the error message in the debug log.

-   **[throwException(message)](#throwexceptionmessage)**  


    Throws a `DataSourceException` and displays the provided message to the user.


### logWarning(message)

Logs the error message in the debug log.

#### Signature

`public void logWarning(String message)`



#### Parameters

-   **_message_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The error message.


#### Return Value

Type: void

### throwException(message)

Throws a `DataSourceException` and displays the provided message to the user.

#### Signature

`public void throwException(String message)`



#### Parameters

-   **_message_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Error message to display to the user.


#### Return Value

Type: void

