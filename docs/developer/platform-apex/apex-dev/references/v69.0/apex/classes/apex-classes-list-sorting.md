---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5122ad456f5a2eaaaf7321a0ab2a6a9bae341941af72626e5671b45b025ef342
title: Lists of Custom Types and Sorting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-list-sorting.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-list-sorting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a66ef0365c3b2a55e9b3adfb6fdde6e7c089ecba7a4747dedd2e69cbbf68fad
products:
  - Salesforce Platform
---

# Lists of Custom Types and Sorting

Lists can hold objects of your user-defined types (your Apex classes). Lists of user-defined types can be sorted.

To sort such a list, your Apex class can implement the `Comparator` interface and pass it as a parameter to the `List.sort` method. Alternatively, your Apex class can implement the `Comparable` interface.

The sort criteria and sort order depend on the implementation that you provide for the `Comparable.compareTo` or the `Comparator.compare` method.

To perform locale-sensitive comparisons and sorting, use the `Collator` class. Because locale-sensitive sorting can produce different results depending on the user running the code, avoid using it in triggers or in code that expects a particular sort order.

**See Also**

- [_Apex Reference Guide_: Collator Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Collator.htm)
- [_Apex Reference Guide_: Comparable Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_comparable.htm)
- [_Apex Reference Guide_: Comparator Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_System_Comparator.htm)
