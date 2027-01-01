---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4c086137cc5052fb75eb9923db95569e9a262d4a89ea36ae8cc21266b98500ed
title: Sets
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/langCon_apex_collections_sets.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections_sets.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc2cfa924dfd8174b85bc030dc1c14b5604baecf72b64ef61b5030102c5d805e
description: A set is an unordered collection of elements that do not contain any duplicates. Set elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.
---
# Sets

A set is an unordered collection of elements that do not contain any duplicates. Set elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.

This table represents a set of strings that uses city names:

<table class="featureTable sort_table" summary=""><tbody class="tbody"><tr><td class="entry">'San Francisco'</td><td class="entry">'New York'</td><td class="entry">'Paris'</td><td class="entry">'Tokyo'</td></tr></tbody></table>

Sets can contain collections that can be nested within one another. For example, you can have a set of lists of sets of Integers. A set can contain up to seven levels of nested collections inside it, that is, up to eight levels overall.

To declare a set, use the Set keyword followed by the primitive data type name within <> characters. For example:

Set<String\> myStringSet = new Set<String\>();

The following example shows how to create a set with two hardcoded string values.

// Defines a new set with two elements
Set<String\> set1 = new Set<String\>{'New York', 'Paris'};

To access elements in a set, use the system methods provided by Apex. For example:

// Define a new set
Set<Integer\> mySet = new Set<Integer\>();
// Add two elements to the set
mySet.add(1);
mySet.add(3);
// Assert that the set contains the integer value we added
Assert.isTrue(mySet.contains(1)); 
// Remove the integer value from the set
mySet.remove(1); 

The following example shows how to create a set from elements of another set.

// Define a new set that contains the
// elements of the set created in the previous example
Set<Integer\> mySet2 = new Set<Integer\>(mySet);
// Assert that the set size equals 1
// Note: The set from the previous example contains only one value
Assert.areEqual(1, mySet2.size());

For more information, including a complete list of all supported set system methods, see [Set Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_set.htm).

Note the following limitations on sets:

- Unlike Java, Apex developers do not need to reference the algorithm that is used to implement a set in their declarations (for example, HashSet or TreeSet). Apex uses a hash structure for all sets.
- A set is an unordered collection—you can’t access a set element at a specific index. You can only iterate over set elements.
- The iteration order of set elements is deterministic, so you can rely on the order being the same in each subsequent execution of the same code.