---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eb54e1956a85c854031aa64396be204d954c5dc80dd845b688d2603c0f019d3
title: QueryLocator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/querylocator/apex-methods-system-database-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4a93f6d26223c4a8b7fb35a57f06885f05d9f3b6a16293c21884a04106e45b9
products:
  - Salesforce Platform
---

# QueryLocator Class

Represents the record set returned by `Database.getQueryLocator` and used with Batch Apex.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## QueryLocator Methods

The following are methods for `QueryLocator`. All are instance methods.

-   **[getQuery()](#getquery)**  


    Returns the query used to instantiate the `Database.QueryLocator` object. This is useful when testing the `start` method.

-   **[iterator()](#iterator)**  


    Returns a new instance of a query locator iterator.


### getQuery()

Returns the query used to instantiate the `Database.QueryLocator` object. This is useful when testing the `start` method.

#### Signature

`public String getQuery()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

#### Usage

You can’t use the [`FOR UPDATE` keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-statements.html) with a getQueryLocator query to lock a set of records. The set of records in the batch is determined when the `start` method is run.

#### Example


```apex
Assert.areEqual(QLReturnedFromStart.getQuery(),
    Database.getQueryLocator([SELECT Id FROM Account], AccessLevel.USER_MODE).getQuery());

```

### iterator()

Returns a new instance of a query locator iterator.

#### Signature

`public Database.QueryLocatorIterator iterator()`



#### Return Value

Type: [Database.QueryLocatorIterator](https://developer.salesforce.com/docs/platform/apex-ref/references/querylocatoriterator/apex-class-database-querylocatoriterator.md#querylocatoriterator-class)

#### Usage

**warning:** To iterate over a query locator, save the iterator instance that this method returns in a variable and then use this variable to iterate over the collection. Calling `iterator` every time you want to perform an iteration can result in incorrect behavior because each call returns a new iterator instance.

For an example, see [QueryLocatorIterator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/querylocatoriterator/apex-class-database-querylocatoriterator.md#querylocatoriterator-class).

