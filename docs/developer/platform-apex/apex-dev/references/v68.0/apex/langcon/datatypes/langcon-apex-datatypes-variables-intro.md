---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2d3e12bc7354dee0540eff3b98ee29bd7446280468bd21d67fbddde5ecf886f
title: Data Types and Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/datatypes/langcon-apex-datatypes-variables-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-datatypes-variables-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78033a801e05d81744fcd37490becdd1d701e27d398284e9bbe8343efb6d6507
products:
  - Salesforce Platform
---

# Data Types and Variables

Apex uses data types, variables, and related language constructs such as enums, constants, expressions, operators, and assignment statements.

- [Data Types](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-data-types.md)


    In Apex, all variables and expressions have a data type, such as sObject, primitive, or enum.

- [Primitive Data Types](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-primitives.md)


    Apex uses the same primitive data types as SOAP API, except for higher-precision Decimal type in certain cases.

- [Collections](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-collections.md)


    Collections in Apex can be lists, sets, or maps.

- [Enums](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-enums.md)


    An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Enums are typically used to define a set of possible values that don’t otherwise have a numerical order. Typical examples include the suit of a card, or a particular season of the year.

- [Variables](https://developer.salesforce.com/docs/platform/apex-dev/langcon/langcon-apex-variables.md)


    Local variables are declared with Java-style syntax.

- [Constants](https://developer.salesforce.com/docs/platform/apex-dev/langcon/langcon-apex-constants.md)


    Apex constants are variables whose values don’t change after being initialized once. Constants can be defined using the `final` keyword.

- [Expressions and Operators](https://developer.salesforce.com/docs/platform/apex-dev/langcon/langcon-apex-expressions.md)


    An expression is a construct made up of variables, operators, and method invocations that evaluates to a single value.

- [Assignment Statements](https://developer.salesforce.com/docs/platform/apex-dev/langcon/langcon-apex-assignment-statements.md)


    An assignment statement is any statement that places a value into a variable.

- [Rules of Conversion](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-rules-of-conversion.md)


    In general, Apex requires you to explicitly convert one data type to another. For example, a variable of the Integer data type cannot be implicitly converted to a String. You must use the `string.format` method. However, a few data types can be implicitly converted, without using a method.
