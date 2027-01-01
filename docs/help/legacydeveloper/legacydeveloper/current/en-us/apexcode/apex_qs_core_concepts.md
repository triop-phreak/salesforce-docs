---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2a68cdf1b9a07cc70ccae82b5bc9c06af31881a5cf65027cb1395994faf8c5fb
title: Understanding Apex Core Concepts
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_qs_core_concepts.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_qs_core_concepts.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc392f550540c0c6ff349993e7a42c4ff45d92d9fc5fd4d1dddbd0259f047a8f
description: Apex code typically contains many things that you're familiar with from other programming languages.
---
# Understanding Apex Core Concepts

Apex code typically contains many things that you're familiar with from other programming languages.

Programming elements in Apex ![Programming Elements in Apex Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/dev_guides/apex/images/AC_Elements.png)

The section describes the basic functionality of Apex, as well as some of the core concepts.

## Using Version Settings

In the Salesforce user interface you can specify a version of the Salesforce API against which to save your Apex class or trigger. This setting indicates not only the version of SOAP API to use, but which version of Apex as well. You can change the version after saving. Every class or trigger name must be unique. You can’t save the same class or trigger against different versions.

You can also use version settings to associate a class or trigger with a particular version of a managed package that is installed in your organization from AppExchange. This version of the managed package continues to be used by the class or trigger if later versions of the managed package are installed, unless you manually update the version setting. To add an installed managed package to the settings list, select a package from the list of available packages. The list is only displayed if you have an installed managed package that is not already associated with the class or trigger.

![The Apex Class Edit page. The Version Settings tab is selected and the Version is set to 16.0.](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/dev_guides/apex/images/API_version.jpg)

For more information about using version settings with managed packages, see About Package Versions in Salesforce Help.

## Naming Variables, Methods and Classes

You can’t use any of the Apex reserved keywords when naming variables, methods, or classes. These include words that are part of Apex and the Lightning Platform, such as list, test, or account, as well as [reserved keywords](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_reserved_words.htm "These words can be used only as keywords.").

## Using Variables and Expressions

Apex is a strongly-typed language, that is, you must declare the data type of a variable when you first refer to it. Apex data types include basic types such as Integer, Date, and Boolean, as well as more advanced types such as lists, maps, objects, and sObjects.

Variables are declared with a name and a data type. You can assign a value to a variable when you declare it. You can also assign values later. Use the following syntax when declaring variables, where datatype, variable\_name, and value are placeholder values:

 datatype​ variable\_name \[ = value\];

![Tip](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note_tip.png)

#### Tip

The semi-colon at the end of preceding codeblock is _not_ optional. You must end all statements with a semi-colon.

The following are examples of variable declarations:

// The following variable has the data type of Integer with the name Count, 
// and has the value of 0.
Integer Count = 0;
// The following variable has the data type of Decimal with the name Total. Note 
// that no value has been assigned to it.
Decimal Total;
// The following variable is an account, which is also referred to as an sObject.
Account MyAcct = new Account();

In Apex, all primitive data type arguments, such as Integer or String, are passed into methods by value. This fact means that any changes to the arguments exist only within the scope of the method. When the method returns, the changes to the arguments are lost.

Non-primitive data type arguments, such as sObjects, are passed into methods by reference. Therefore, when the method returns, the passed-in argument still references the same object as before the method call. Within the method, the reference can't be changed to point to another object, but the values of the object's fields can be changed.

## Using Statements

A statement is any coded instruction that performs an action.

In Apex, statements must end with a semicolon and can be one of these types:

- Assignment, such as assigning a value to a variable
- Conditional (if-else)
- Loops:
    - Do-while
    - While
    - For
- Locking
- Data Manipulation Language (DML)
- Transaction Control
- Method Invoking
- Exception Handling

A block is a series of statements that are grouped with curly braces and can be used in any place where a single statement is allowed. For example:

if (true) {
    System.debug(1);
    System.debug(2);
} else {
    System.debug(3);
    System.debug(4);
}

In cases where a block consists of only one statement, the curly braces can be left off. For example:

if (true) 
    System.debug(1);
else 
    System.debug(2);

## Using Collections

Apex has the following types of collections:

- Lists (arrays)
- Maps
- Sets

A list is a collection of elements, such as Integers, Strings, objects, or other collections. Use a list when the sequence of elements is important. You can have duplicate elements in a list.

The first index position in a list is always 0.

To create a list:

- Use the new keyword
- Use the List keyword followed by the element type contained within <> characters.

Use the following syntax for creating a list, where datatype, list\_name, value, and value2 are placeholder values:

List <datatype> list\_name
   \[= new List<datatype>();\] |
   \[=new List<datatype>{value \[, value2. . .\]};\] |
   ;

The following example creates a list of Integer, and assigns it to the variable My\_List. Remember, because Apex is strongly typed, you must declare the data type of My\_List as a list of Integer.

List<Integer\> My\_List = new List<Integer\>();

For more information, see [Lists](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections_lists.htm "A list is an ordered collection of elements that are distinguished by their indices. List elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.").

A set is a collection of unique, unordered elements. It can contain primitive data types, such as String, Integer, Date, and so on. It can also contain more complex data types, such as sObjects.

To create a set:

- Use the new keyword
- Use the Set keyword followed by the primitive data type contained within <> characters

Use the following syntax for creating a set, where datatype, set\_name, value, and value2 are placeholder values:

Set<datatype> set\_name 
   \[= new Set<datatype>();\] |
   \[= new Set<datatype>{value \[, value2. . .\] };\] |
   ;

The following example creates a set of String. The values for the set are passed in using the curly braces {}.

Set<String\> My\_String = new Set<String\>{'a', 'b', 'c'};

For more information, see [Sets](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections_sets.htm "A set is an unordered collection of elements that do not contain any duplicates. Set elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.").

A map is a collection of key-value pairs. Keys can be any primitive data type. Values can include primitive data types, as well as objects and other collections. Use a map when finding something by key matters. You can have duplicate values in a map, but each key must be unique.

To create a map:

- Use the new keyword
- Use the Map keyword followed by a key-value pair, delimited by a comma and enclosed in <> characters.

Use the following syntax for creating a map, where key\_datatype, value\_datatype, map\_name, key1\_value, value1\_value, key2\_value, and value2\_value are placeholder values:

Map<key\_datatype, value\_datatype> map\_name
   \[=new Map<key\_datatype, value\_datatype>();\] | 
   \[=new Map<key\_datatype, value\_datatype>
   {key1\_value => value1\_value 
   \[, key2\_value => value2\_value. . .\]};\] |
   ;

The following example creates a map that has a data type of Integer for the key and String for the value. In this example, the values for the map are being passed in between the curly braces {} as the map is being created.

Map<Integer, String\> My\_Map = new Map<Integer, String\>{1 => 'a', 2 => 'b', 3 => 'c'};

For more information, see [Maps](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections_maps.htm "A map is a collection of key-value pairs where each unique key maps to a single value. Keys and values can be any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.").

## Using Branching

An if statement is a true-false test that enables your application to do different things based on a condition. The basic syntax is as follows, where Condition is a placeholder value:

if (Condition){
// Do this if the condition is true
} else {
// Do this if the condition is not true
}

For more information, see [Conditional (If-Else) Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_if_else.htm "The conditional statement in Apex works similarly to Java.").

## Using Loops

While the if statement enables your application to do things based on a condition, loops tell your application to do the same thing again and again based on a condition. Apex supports the following types of loops:

- Do-while
- While
- For

A Do-while loop checks the condition after the code has executed.

A While loop checks the condition at the start, before the code executes.

A For loop enables you to more finely control the condition used with the loop. In addition, Apex supports traditional For loops where you set the conditions, as well as For loops that use lists and SOQL queries as part of the condition.

For more information, see [Loops](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_loops.htm "Apex supports five types of procedural loops.").

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro_what_is_apex.htm "What is Apex?")
- [Next →](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro_when_use_apex.htm "When Should I Use Apex?")