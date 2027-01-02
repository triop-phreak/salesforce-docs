---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7ec640f1ed04c0b14e0fc60de4dee818f69a6c29dcd04b9949efad4488353c5
title: QueryLocatorIterator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/querylocatoriterator/apex-class-database-querylocatoriterator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-querylocatoriterator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6298b83478196e408a8a97ed0c7c31b377ec55950f0912523f3ddf8c0a83a04
products:
  - Salesforce Platform
---

# QueryLocatorIterator Class

Represents an iterator over a query locator record set.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Example

This sample shows how to obtain an iterator for a query locator, which contains five accounts. This sample calls `hasNext` and `next` to get each record in the collection.




```apex
// Get a query locator
Database.QueryLocator q = Database.getQueryLocator(
    [SELECT Name FROM Account LIMIT 5], AccessLevel.USER_MODE);
// Get an iterator
Database.QueryLocatorIterator it =  q.iterator();
 
// Iterate over the records
while (it.hasNext())
{
    Account a = (Account)it.next();
    System.debug(a);
}
```

## QueryLocatorIterator Methods

The following are methods for `QueryLocatorIterator`. All are instance methods.

-   **[hasNext()](#hasnext)**  


    Returns `true` if there are one or more records remaining in the collection; otherwise, returns `false`.

-   **[next()](#next)**  


    Advances the iterator to the next sObject record and returns the sObject.


### hasNext()

Returns `true` if there are one or more records remaining in the collection; otherwise, returns `false`.

#### Signature

`public Boolean hasNext()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### next()

Advances the iterator to the next sObject record and returns the sObject.

#### Signature

`public sObject next()`



#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

#### Usage

Because the return value is the generic sObject type, you must cast it if using a more specific type. For example:


```apex
Account a = (Account)myIterator.next();
```

#### Example


```apex
Account a = (Account)myIterator.next();
```

