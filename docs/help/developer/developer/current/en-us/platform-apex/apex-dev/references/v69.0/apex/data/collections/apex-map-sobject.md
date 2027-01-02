---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 313db72ac78ca2066c93c886918e1e9605c05706740648bcfa4b80cb9412a4d8
title: Maps of sObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/collections/apex-map-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-map-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29cd3cb5e4ec158a19954722df8e32edb0ca9987c0427bd7a03db50707f4bd65
products:
  - Salesforce Platform
---

# Maps of sObjects

Map keys and values can be of any data type, including sObject types, such as Account.

Maps can hold sObjects both in their keys and values. A map key represents a unique value that maps to a map value. For example, a common key would be an ID that maps to an account (a specific sObject type). This example shows how to define a map whose keys are of type ID and whose values are of type Account.



```apex
Map<ID, Account> m = new Map<ID, Account>();
```

As with primitive types, you can populate map key-value pairs when the map is declared by using curly brace (`{}`) syntax. Within the curly braces, specify the key first, then specify the value for that key using `=>`. This example creates a map of integers to accounts lists and adds one entry using the account list created earlier.



```apex
Account[] accs = new Account[5]; // Account[] is synonymous with List<Account>
Map<Integer, List<Account>> m4 = new Map<Integer, List<Account>>{1 => accs};

```

Maps allow sObjects in their keys. You must use sObjects in the keys only when the sObject field values won’t change.

## Auto-Populating Map Entries from a SOQL Query

When working with SOQL queries, maps can be populated from the results returned by the SOQL query. The map key must be declared with an ID or String data type, and the map value must be declared as an sObject data type.

This example shows how to populate a new map from a query. In the example, the SOQL query returns a list of accounts with their `Id` and `Name` fields. The `new` operator uses the returned list of accounts to create a map.



```apex
// Populate map from SOQL query
Map<ID, Account> m = new Map<ID, Account>([SELECT Id, Name FROM Account WITH USER_MODE LIMIT 10]);
// After populating the map, iterate through the map entries
for (ID idKey : m.keyset()) {
    Account a = m.get(idKey);
    System.debug(a);
}
```

One common usage of this map type is for in-memory “joins” between two tables.

**note:** RecentlyViewed records for users who are members of several communities can’t be retrieved automatically into a map via Apex. This is because records of a user with different networks can result in duplicate IDs that maps don’t support. For more information, see [RecentlyViewed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recentlyviewed.htm).

## Using Map Methods

The `Map` class exposes various methods that you can use to work with map elements, such as adding, removing, or retrieving elements. This example uses Map methods to add new elements and retrieve existing elements from the map. This example also checks for the existence of a key and gets the set of all keys. The map in this example has one element with an integer key and an account value.



```apex
Account myAcct = new Account();  // Define a new account
Map<Integer, Account> m = new Map<Integer, Account>(); // Define a new map
m.put(1, myAcct);                  // Insert a new key-value pair in the map
Assert.isTrue(m.containsKey(1));  // Assert that the map contains a key
Account a = m.get(1);              // Retrieve a value, given a particular key
Set<Integer> s = m.keySet();       // Return a set that contains all of the keys in the map
```

- **[sObject Map Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/collections/apex-map-sobject-considerations.md)**
