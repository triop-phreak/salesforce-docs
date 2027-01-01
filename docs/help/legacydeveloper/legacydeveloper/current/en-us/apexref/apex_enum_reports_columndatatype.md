---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 683baec275dbf83c0170fd8c856c3192f055a8d8b86c6912529ac36a28220ff4
title: ColumnDataType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_reports_columndatatype.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_columndatatype.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb1b25cde70db624d92e79e300b23d825e4b9bf43305ba8c252d3f6de82cb274
description: The Reports.ColumnDataType enum describes the type of data in a column. It is returned by the getDataType method.
---
# ColumnDataType Enum

The Reports.ColumnDataType enum describes the type of data in a column. It is returned by the getDataType method.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## Enum Values

The following are the values of the Reports.ColumnDataType enum.

| Value | Description |
| --- | --- |
| BOOLEAN\_DATA | Boolean (true or false) values |
| COMBOBOX\_DATA | Comboboxes, which provide a set of enumerated values and enable the user to specify a value that is not in the list |
| CURRENCY\_DATA | Currency values |
| DATETIME\_DATA | DateTime values |
| DATE\_DATA | Date values |
| DOUBLE\_DATA | Double values |
| EMAIL\_DATA | Email addresses |
| ID\_DATA | An object’s Salesforce ID |
| INT\_DATA | Integer values |
| MULTIPICKLIST\_DATA | Multi-select picklists, which provide a set of enumerated values from which multiple values can be selected |
| PERCENT\_DATA | Percent values |
| PHONE\_DATA | Phone numbers. Values can include alphabetic characters. Client applications are responsible for phone number formatting. |
| PICKLIST\_DATA | Single-select picklists, which provide a set of enumerated values from which only one value can be selected |
| REFERENCE\_DATA | Cross-references to another object, analogous to a foreign key field |
| STRING\_DATA | String values |
| TEXTAREA\_DATA | String values that are displayed as multiline text fields |
| TIME\_DATA | Time values |
| URL\_DATA | URL values that are displayed as hyperlinks |