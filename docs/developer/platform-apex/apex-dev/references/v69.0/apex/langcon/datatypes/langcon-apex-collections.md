---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 181d6aacfa77460a45fd4a2072144e858efaa8f318c1a508058ba84ff0dcc597
title: Collections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-collections.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6f8e725ee76e3e272ea2a499f1ef155d1bd97812ed1ef15f63e9e872e205a54
products:
  - Salesforce Platform
---

# Collections

Collections in Apex can be lists, sets, or maps.

**note:** There is no limit on the number of items a collection can hold. However, there is a general limit on heap size.

- **[Lists](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-lists.md)**


    A list is an ordered collection of elements that are distinguished by their indices. List elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.

- **[Sets](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-sets.md)**


    A set is an unordered collection of elements that do not contain any duplicates. Set elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.

- **[Maps](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-maps.md)**


    A map is a collection of key-value pairs where each unique key maps to a single value. Keys and values can be any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.

- **[Parameterized Typing](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-parameterized-types.md)**


    Apex, in general, is a statically-typed programming language, which means users must specify the data type for a variable before that variable can be used.

**See Also**

- [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md)
