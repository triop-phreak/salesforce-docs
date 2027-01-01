---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 844da2e8c9755cef8328718b1b3e4f8c4db57272cc67f60965644b88dfb83b94
title: SOAPType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_Schema_SOAPType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_SOAPType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e478859a5f8b0d2a8df13cd438d28336d9a0206e43f44b30e18eafba18f46a
description: A Schema.SOAPType enum value is returned by the field describe result getSoapType method.
---
# SOAPType Enum

A Schema.SOAPType enum value is returned by the field describe result getSoapType method.

## Namespace

[Schema](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Schema.htm "The Schema namespace provides classes and methods for schema metadata information.")

| Type Field Value | What the Field Object Contains |
| --- | --- |
| anytype | Any value of the following types: String, Boolean, Integer, Double, ID, Date or DateTime. |
| base64binary | Base64-encoded arbitrary binary data (of type base64Binary) |
| Boolean | Boolean (true or false) values |
| Date | Date values |
| DateTime | DateTime values |
| Double | Double values |
| ID | Primary key field for an object |
| Integer | Integer values |
| String | String values |
| Time | Time values |

## Usage

To programmatically retrieve the list of valid SOAPType enum values, use this code sample.

system.debug(SoapType.values().size()); //Gets the number of supported values
for (SoapType st : SoapType.values()) system.debug(st);

For more information, see [SOAPTypes](https://developer.salesforce.com/docs/atlas.en-us.264.0.api.meta/api/sforce_api_calls_describesobjects_describesobjectresult.htm#soaptype_topic "HTML (New Window)") in the SOAP API Developer Guide. For more information about the methods shared by all enums, see [Enum Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_enum.htm "An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Apex provides built-in enums, such as LoggingLevel, and you can define your own enum.").