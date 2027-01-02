---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31fa6be229a8edd3e8d3ae347d76ce64a23a6781ad61b92298b2400ed2f0806c
title: Classes and Collections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-collections.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-collections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32f4063ce3b2dacdeb9972758de9228193494d76b90c6b6d318594f4f48e4b68
products:
  - Salesforce Platform
---

# Classes and Collections

Lists and maps can be used with classes and interfaces, in the same ways that lists and maps can be used with sObjects. This means, for example, that you can use a user-defined data type for the value or the key of a map. Likewise, you can create a set of user-defined objects.

If you create a map or list of interfaces, any child type of the interface can be put into that collection. For instance, if the List contains an interface _i1_, and _MyC_ implements _i1_, then _MyC_ can be placed in the list.

**See Also**

- [Using Custom Types in Map Keys and Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-collections-maps-keys-userdefined.md)
