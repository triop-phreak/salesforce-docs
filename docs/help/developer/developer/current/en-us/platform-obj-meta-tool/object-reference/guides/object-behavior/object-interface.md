---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6003c252623e97a1780b35b446eff0101d89ac61cc7b75a5930cd7f0d3fde005
title: Object Interfaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/object-behavior/object-interface.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/object-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee76b5f2fbecceb4daa74d44863cf4e78da1e778eb86f1063577ef67c24f2d45
products:
  - Salesforce Platform
---

# Object Interfaces

An object interface defines the business logic that an object implements. The object that implements the interface, called the **implementor**, stores the data and implements the business logic.

An API that accepts a parameter with an object interface data type can accept any implementor of the object interface. For example, `/calculate-price` accepts the SalesTransaction object interface. You can use any implementor of SalesTransaction, such as an Order object, in the `/calculate-price` request.

**See Also**

- [Object Interfaces](https://developer.salesforce.com/docs/platform/object-reference/references/object-interfaces/object-interfaces-list.html)
