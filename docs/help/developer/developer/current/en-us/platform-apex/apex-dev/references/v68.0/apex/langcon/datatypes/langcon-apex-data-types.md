---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8285ca38e9d5d7a9ce80aa8e19c54ef22343b8467dd682f681e252cdccc9cc95
title: Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/datatypes/langcon-apex-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 805f83b47c0e04f7e9ac78974b12aee85529286c0d4bbc4e22cdd969ac025463
products:
  - Salesforce Platform
---

# Data Types

In Apex, all variables and expressions have a data type, such as sObject, primitive, or enum.

- A primitive, such as an Integer, Double, Long, Date, Datetime, String, ID, or Boolean (see [Primitive Data Types](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.md))
- An sObject, either as a generic sObject or as a specific sObject, such as an Account, Contact, or MyCustomObject\_\_c (see [Working with sObjects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-sobjects.md) in Chapter 4.)
- A collection, including:

  - A list (or array) of primitives, sObjects, user defined objects, objects created from Apex classes, or collections (see [Lists](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-lists.md))
  - A set of primitives (see [Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-sets.md))
  - A map from a primitive to a primitive, sObject, or collection (see [Maps](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.md))

- A typed list of values, also known as an _enum_ (see [Enums](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-enums.md))
- Objects created from user-defined Apex classes (see [Classes, Objects, and Interfaces](https://developer.salesforce.com/docs/platform/apex-dev/classes/apex-classes.md))
- Objects created from system supplied Apex classes
- Null (for the `null` constant, which can be assigned to any variable)

Methods can return values of any of the listed types, or return no value and be of type Void.

Type checking is strictly enforced at compile time. For example, the parser generates an error if an object field of type Integer is assigned a value of type String. However, all compile-time exceptions are returned as specific fault codes, with the line number and column of the error. For more information, see [Debugging Apex](https://developer.salesforce.com/docs/platform/apex-dev/debugging/apex-debugging.md).
