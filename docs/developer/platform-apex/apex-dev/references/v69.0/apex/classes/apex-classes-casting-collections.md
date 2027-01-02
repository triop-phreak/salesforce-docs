---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77790413c56ce448f2f17ac2e28f013a47629836e911268ff8f1bc2b374a408d
title: Collection Casting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-casting-collections.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-casting-collections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6831888605bf4550fc152a210a7d83cf9642b546b71fd8bc8c1362af05bac6b9
products:
  - Salesforce Platform
---

# Collection Casting

Because collections in Apex have a declared type at runtime, Apex allows collection casting.

Collections can be cast in a similar manner that arrays can be cast in Java. For example, a list of CustomerPurchaseOrder objects can be assigned to a list of PurchaseOrder objects if class `CustomerPurchaseOrder` is a child of class `PurchaseOrder`.



```apex
public virtual with sharing class PurchaseOrder {
}
```



```apex
public with sharing class CustomerPurchaseOrder extends PurchaseOrder {
}
```



```apex
List<CustomerPurchaseOrder> CPOs = new List<CustomerPurchaseOrder>();
List<PurchaseOrder> POs = CPOs;

// This cast succeeds because POs still has the runtime type List<CustomerPurchaseOrder>.
List<CustomerPurchaseOrder> restored = (List<CustomerPurchaseOrder>) POs;

// This cast fails at runtime because genericOrders was instantiated as List<PurchaseOrder>.
// List<PurchaseOrder> genericOrders = new List<PurchaseOrder>();
// List<CustomerPurchaseOrder> invalid = (List<CustomerPurchaseOrder>) genericOrders;
```

Once the `CustomerPurchaseOrder` list is assigned to the `PurchaseOrder` list variable, it can be cast back to a list of CustomerPurchaseOrder objects, but only because that instance was originally instantiated as a list of CustomerPurchaseOrder objects. A list of PurchaseOrder objects that is instantiated as such cannot be cast to a list of CustomerPurchaseOrder objects, even if the list of PurchaseOrder objects contains only CustomerPurchaseOrder objects.

If the user of a PurchaseOrder list that only includes CustomerPurchaseOrder objects tries to insert a non-CustomerPurchaseOrder subclass of `PurchaseOrder` (such as `InternalPurchaseOrder`), a runtime exception results. This is because Apex collections have a declared type at runtime.

**note:** Maps behave in the same way as lists with regards to the value side of the Map. If the value side of map A can be cast to the value side of map B, and they have the same key type, then map A can be cast to map B. A runtime error results if the casting is not valid with the particular map at runtime.
