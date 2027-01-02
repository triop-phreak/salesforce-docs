---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8170bcd3c04e3fe37c0308eb553dec0faf7a72576a529f36034033e5057f8321
title: Classes, Objects, and Interfaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98c765f4f11a2510b419ab17d2d0e57b73f5bfd8db7eeaff4c1f5ccb7a7dc371
products:
  - Salesforce Platform
---

# Classes, Objects, and Interfaces

Apex classes are modeled on their counterparts in Java. You’ll define, instantiate, and extend classes, and you’ll work with interfaces, Apex class versions, properties, and other related class concepts.

- [Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.md)


    As in Java, you can create classes in Apex. A _class_ is a template or blueprint from which objects are created. An _object_ is an instance of a class.

- [Interfaces](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-interfaces.md)


    An _interface_ is like a class in which none of the methods have been implemented—the method signatures are there, but the body of each method is empty. To use an interface, another class must implement it by providing a body for all of the methods contained in the interface.

- [Keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords.md)


    Apex provides the keywords `final`, `instanceof`, `super`, `this`, `transient`, `with sharing` and `without sharing`.

- [Annotations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation.md)


    An Apex annotation modifies the way that a method or class is used, similar to annotations in Java. Annotations are defined with an initial `@` symbol, followed by the appropriate keyword.

- [Classes and Casting](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-casting.md)


    In general, all type information is available at run time. This means that Apex enables _casting_, that is, a data type of one class can be assigned to a data type of another class, but only if one class is a subclass of the other class. Use casting when you want to convert an object from one data type to another.

- [Differences Between Apex Classes and Java Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.md)


    Apex classes and Java classes work in similar ways, but there are some significant differences.

- [Class Definition Creation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-creating.md)


    Use the class editor to create a class in Salesforce.

- [Namespace Prefix](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespace-prefix.md)


    The Salesforce application supports the use of _namespace prefixes_. Namespace prefixes are used in managed AppExchange packages to differentiate custom object and field names from names used by other organizations.

- [Apex Code Versions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-intro.md)


    To aid backwards-compatibility, classes and triggers are stored with the version settings for a specific Salesforce API version.

- [Lists of Custom Types and Sorting](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-list-sorting.md)


    Lists can hold objects of your user-defined types (your Apex classes). Lists of user-defined types can be sorted.

- [Using Custom Types in Map Keys and Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-collections-maps-keys-userdefined.md)


    You can add instances of your own Apex classes to maps and sets.
