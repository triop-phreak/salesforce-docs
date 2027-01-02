---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6c911f24ccf947eb01ea443594e8d4ff3b95f48bb5ba22ffcd8de4dbeb1da92
title: Enum Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/enum/apex-methods-system-enum.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-enum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38d2a25b833d7bf700e83b9800ac46decc5d5f057ffb175cd0b830d38c6ba202
products:
  - Salesforce Platform
---

# Enum Methods

An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Apex provides built-in enums, such as `LoggingLevel`, and you can define your own enum.

All Apex enums, whether user-defined enums or built-in enums, have these common methods:

-   **`values`**: This method returns the values of the Enum as a list of the same Enum type.
-   **`valueOf(string enumStr)`**: This method converts a specified string to an enum constant value. An exception is thrown if the input string doesn’t match an enum value.

Each Enum value has the following methods that take no arguments.

-   **`name`**: Returns the name of the Enum item as a String.
-   **`ordinal`**: Returns the position of the item, as an Integer, in the list of Enum values starting with zero.

Enum values cannot have user-defined methods added to them.

For more information about Enum, see [Enums](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-enums.html).

## Example


```apex
Integer i = StatusCode.DELETE_FAILED.ordinal();

String s = StatusCode.DELETE_FAILED.name();

List<StatusCode> values = StatusCode.values();

StatusCode statusCodeValue = StatusCode.valueOf('delete_failed');

```

