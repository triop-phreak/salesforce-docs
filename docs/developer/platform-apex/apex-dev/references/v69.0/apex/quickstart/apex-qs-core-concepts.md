---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2900c06d64556d1a788972b51bff5a1a717cad14a05dcc681daf7dff76c5e503
title: Understanding Apex Core Concepts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/quickstart/apex-qs-core-concepts.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29e4a01abb137b13484dab365dd773ca0795d761c7a54136cecfde16dc8526e2
products:
  - Salesforce Platform
---

# Understanding Apex Core Concepts

Apex code typically contains many things that you're familiar with from other programming languages.

![Programming Elements in Apex Code](https://developer.salesforce.com/media/apex-dev/AC_Elements.png)

Programming elements in Apex

The section describes the basic functionality of Apex, as well as some of the core concepts.

## Using Version Settings

In the Salesforce user interface you can specify a version of the Salesforce API against which to save your Apex class or trigger. This setting indicates not only the version of SOAP API to use, but which version of Apex as well. You can change the version after saving. Every class or trigger name must be unique. You can’t save the same class or trigger against different versions.

You can also use version settings to associate a class or trigger with a particular version of a managed package that is installed in your organization from AppExchange. This version of the managed package continues to be used by the class or trigger if later versions of the managed package are installed, unless you manually update the version setting. To add an installed managed package to the settings list, select a package from the list of available packages. The list is only displayed if you have an installed managed package that is not already associated with the class or trigger.

![The Apex Class Edit page. The Version Settings tab is selected and the Version is set to 16.0.](https://developer.salesforce.com/media/apex-dev/API_version.jpg)

For more information about using version settings with managed packages, see _About Package Versions_ in Salesforce Help.

## Naming Variables, Methods and Classes

You can’t use any of the Apex reserved keywords when naming variables, methods, or classes. These include words that are part of Apex and the Lightning Platform, such as `list`, `test`, or `account`, as well as [reserved keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/appendices/apex-reserved-words.md).

## Using Variables and Expressions

Apex is a _strongly-typed_ language, that is, you must declare the data type of a variable when you first refer to it. Apex data types include basic types such as Integer, Date, and Boolean, as well as more advanced types such as lists, maps, objects, and sObjects.

Variables are declared with a name and a data type. You can assign a value to a variable when you declare it. You can also assign values later. Use the following syntax when declaring variables, where _datatype_, _variable_name_, and _value_ are placeholder values:



```apex
 datatype​ variable_name [ = value];
```

**tip:** The semi-colon at the end of preceding codeblock is _not_ optional. You must end all statements with a semi-colon.

The following are examples of variable declarations:



```apex
// The following variable has the data type of Integer with the name Count,
// and has the value of 0.
Integer Count = 0;
// The following variable has the data type of Decimal with the name Total. Note
// that no value has been assigned to it.
Decimal Total;
// The following variable is an account, which is also referred to as an sObject.
Account MyAcct = new Account();
```

In Apex, all primitive data type arguments, such as Integer or String, are passed into methods by value. This fact means that any changes to the arguments exist only within the scope of the method. When the method returns, the changes to the arguments are lost.

Non-primitive data type arguments, such as sObjects, are passed into methods by reference. Therefore, when the method returns, the passed-in argument still references the same object as before the method call. Within the method, the reference can't be changed to point to another object, but the values of the object's fields can be changed.

## Using Statements

A _statement_ is any coded instruction that performs an action.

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

A _block_ is a series of statements that are grouped with curly braces and can be used in any place where a single statement is allowed. For example:



```apex
if (true) {
    System.debug(1);
    System.debug(2);
} else {
    System.debug(3);
    System.debug(4);
}
```

In cases where a block consists of only one statement, the curly braces can be left off. For example:



```apex
if (true)
    System.debug(1);
else
    System.debug(2);


```

## Using Collections

Apex has the following types of collections:

- Lists (arrays)
- Maps
- Sets

A _list_ is a collection of elements, such as Integers, Strings, objects, or other collections. Use a list when the sequence of elements is important. You can have duplicate elements in a list.

The first index position in a list is always 0.

To create a list:

- Use the `new` keyword
- Use the `List` keyword followed by the element type contained within `<>` characters.

Use the following syntax for creating a list, where _datatype_, _list_name_, _value_, and _value2_ are placeholder values:



```apex
List <datatype> list_name
   [= new List<datatype>();] |
   [=new List<datatype>{value [, value2. . .]};] |
   ;

```

The following example creates a list of Integer, and assigns it to the variable `My_List`. Remember, because Apex is strongly typed, you must declare the data type of `My_List` as a list of Integer.



```apex
List<Integer> My_List = new List<Integer>();
```

For more information, see [Lists](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-collections-lists.md).

A _set_ is a collection of unique, unordered elements. It can contain primitive data types, such as String, Integer, Date, and so on. It can also contain more complex data types, such as sObjects.

To create a set:

- Use the `new` keyword
- Use the `Set` keyword followed by the primitive data type contained within `<>` characters

Use the following syntax for creating a set, where _datatype_, _set_name_, _value_, and _value2_ are placeholder values:



```apex
Set<datatype> set_name
   [= new Set<datatype>();] |
   [= new Set<datatype>{value [, value2. . .] };] |
   ;
```

The following example creates a set of String. The values for the set are passed in using the curly braces `{}`.



```apex
Set<String> My_String = new Set<String>{'a', 'b', 'c'};
```

For more information, see [Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-collections-sets.md).

A _map_ is a collection of key-value pairs. Keys can be any primitive data type. Values can include primitive data types, as well as objects and other collections. Use a map when finding something by key matters. You can have duplicate values in a map, but each key must be unique.

To create a map:

- Use the `new` keyword
- Use the `Map` keyword followed by a key-value pair, delimited by a comma and enclosed in `<>` characters.

Use the following syntax for creating a map, where _key_datatype_, _value_datatype_, _map_name_, _key1_value_, _value1_value_, _key2_value_, and _value2_value_ are placeholder values:



```apex
Map<key_datatype, value_datatype> map_name
   [=new Map<key_datatype, value_datatype>();] |
   [=new Map<key_datatype, value_datatype>
   {key1_value => value1_value
   [, key2_value => value2_value. . .]};] |
   ;
```

The following example creates a map that has a data type of Integer for the key and String for the value. In this example, the values for the map are being passed in between the curly braces `{}` as the map is being created.



```apex
Map<Integer, String> My_Map = new Map<Integer, String>{1 => 'a', 2 => 'b', 3 => 'c'};
```

For more information, see [Maps](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-collections-maps.md).

## Using Branching

An `if` statement is a true-false test that enables your application to do different things based on a condition. The basic syntax is as follows, where `Condition` is a placeholder value:



```apex
if (Condition){
// Do this if the condition is true
} else {
// Do this if the condition is not true
}
```

For more information, see [Conditional (If-Else) Statements](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-if-else.md).

## Using Loops

While the `if` statement enables your application to do things based on a condition, loops tell your application to do the same thing again and again based on a condition. Apex supports the following types of loops:

- Do-while
- While
- For

A _Do-while_ loop checks the condition after the code has executed.

A _While_ loop checks the condition at the start, before the code executes.

A _For_ loop enables you to more finely control the condition used with the loop. In addition, Apex supports traditional For loops where you set the conditions, as well as For loops that use lists and SOQL queries as part of the condition.

For more information, see [Loops](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/loops/langcon-apex-loops.md).
