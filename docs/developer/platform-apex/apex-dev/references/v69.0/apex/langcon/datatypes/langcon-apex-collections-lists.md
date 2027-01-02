---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d2a995eb5cdaa72e26b064908f3937bbfe43156f9f2f297b1d5461f41aa8f13
title: Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-collections-lists.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 936f2d3b7cf5c6cb1b486f4947cd422c8e58f2d37835bd02e67673b79a8d573b
products:
  - Salesforce Platform
---

# Lists

A list is an ordered collection of elements that are distinguished by their indices. List elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.

This table is a visual representation of a list of Strings:

| Index 0 | Index 1  | Index 2  | Index 3 | Index 4 | Index 5  |
| ------- | -------- | -------- | ------- | ------- | -------- |
| 'Red'   | 'Orange' | 'Yellow' | 'Green' | 'Blue'  | 'Purple' |

The index position of the first element in a list is always 0.

Lists can contain any collection and can be nested within one another and become multidimensional. For example, you can have a list of lists of sets of Integers. A list can contain up to seven levels of nested collections inside it, that is, up to eight levels overall.

To declare a list, use the `List` keyword followed by the primitive data, sObject, nested list, map, or set type within \<> characters. For example:



```apex
// Create an empty list of String
List<String> my_list = new List<String>();
// Create a nested list
List<List<Set<Integer>>> my_list_2 = new List<List<Set<Integer>>>();

```

To access elements in a list, use the `List` methods provided by Apex. For example:



```apex
List<Integer> myList = new List<Integer>(); // Define a new list
myList.add(47);                    // Adds a second element of value 47 to the end
                                       // of the list
Integer i = myList.get(0);                   // Retrieves the element at index 0
myList.set(0, 1);                           // Adds the integer 1 to the list at index 0
myList.clear();                    // Removes all elements from the list

```

For more information, including a complete list of all supported methods, see [List Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm).

## Using Array Notation for One-Dimensional Lists

When using one-dimensional lists of primitives or objects, you can also use more traditional array notation to declare and reference list elements. For example, you can declare a one-dimensional list of primitives or objects by following the data type name with the [] characters:



```apex
String[] colors = new List<String>();

```

These two statements are equivalent to the previous:



```apex
List<String> colors = new String[1];

```



```apex
String[] colors = new String[1];

```

To reference an element of a one-dimensional list, you can also follow the name of the list with the element's index position in square brackets. For example:



```apex
colors[0] = 'Green';
```

Even though the size of the previous `String` array is defined as one element (the number between the brackets in `new String[1]`), lists are elastic and can grow as needed provided that you use the `List` `add` method to add new elements. For example, you can add two or more elements to the `colors` list. But if you’re using square brackets to add an element to a list, the list behaves like an array and isn’t elastic, that is, you won’t be allowed to add more elements than the declared array size.

All lists are initialized to `null`. Lists can be assigned values and allocated memory using literal notation. The following examples declare Integer lists using literal notation.

## Defines an Integer list of size zero with no elements.



```apex
List<Integer> ints = new Integer[0];
```

## Defines an Integer list with memory allocated for six Integers.



```apex
List<Integer> ints = new Integer[6];
```

- **[List Sorting](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections-lists-sorting.md)**


    You can sort list elements and the sort order depends on the data type of the elements.
