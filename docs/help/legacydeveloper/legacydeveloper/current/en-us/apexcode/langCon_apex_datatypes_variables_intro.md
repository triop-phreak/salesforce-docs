---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ae8792f504a1e7679a796a23f31daa0ab37e2af6f76a4b1842872898d5dd2454
title: Data Types and Variables
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/langCon_apex_datatypes_variables_intro.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_datatypes_variables_intro.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1aae3650cef2bde3607d36e1c88f7619096ca4e76ec586b6c872aa17d0fa32
description: Apex uses data types, variables, and related language constructs such as enums, constants, expressions, operators, and assignment statements.
---
# Data Types and Variables

Apex uses data types, variables, and related language constructs such as enums, constants, expressions, operators, and assignment statements.

1. [Data Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_data_types.htm)  
    In Apex, all variables and expressions have a data type, such as sObject, primitive, or enum.
2. [Primitive Data Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_primitives.htm)  
    Apex uses the same primitive data types as SOAP API, except for higher-precision Decimal type in certain cases.
3. [Collections](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_collections.htm)  
    Collections in Apex can be lists, sets, or maps.
4. [Enums](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_enums.htm)  
    An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Enums are typically used to define a set of possible values that don’t otherwise have a numerical order. Typical examples include the suit of a card, or a particular season of the year.
5. [Variables](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_variables.htm)  
    Local variables are declared with Java-style syntax.
6. [Constants](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_constants.htm)  
    Apex constants are variables whose values don’t change after being initialized once. Constants can be defined using the final keyword.
7. [Expressions and Operators](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_expressions.htm)  
    An expression is a construct made up of variables, operators, and method invocations that evaluates to a single value.
8. [Assignment Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_assignment_statements.htm)  
    An assignment statement is any statement that places a value into a variable.
9. [Rules of Conversion](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_rules_of_conversion.htm)  
    In general, Apex requires you to explicitly convert one data type to another. For example, a variable of the Integer data type cannot be implicitly converted to a String. You must use the string.format method. However, a few data types can be implicitly converted, without using a method.