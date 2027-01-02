---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7865f98b638543119ee3d5ad4b5386bf544cb91479e2a4f7b12bd1b6614ac6fb
title: ColumnDataType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/columndatatype/apex-enum-reports-columndatatype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-columndatatype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e23679c9574cb93ee9d5ec76b14b52aad7cfff981ab91ca62f4362c469473d46
products:
  - Salesforce Platform
---

# ColumnDataType Enum

The `Reports.ColumnDataType` enum describes the type of data in a column. It is returned by the `getDataType` method.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Enum Values

The following are the values of the `Reports.ColumnDataType` enum.

|Value|Description|
|-----|-----------|
|`BOOLEAN_DATA`|Boolean (`true` or `false`) values|
|`COMBOBOX_DATA`|Comboboxes, which provide a set of enumerated values and enable the user to specify a value that is not in the list|
|`CURRENCY_DATA`|Currency values|
|`DATETIME_DATA`|DateTime values|
|`DATE_DATA`|Date values|
|`DOUBLE_DATA`|Double values|
|`EMAIL_DATA`|Email addresses|
|`ID_DATA`|An object’s Salesforce ID|
|`INT_DATA`|Integer values|
|`MULTIPICKLIST_DATA`|Multi-select picklists, which provide a set of enumerated values from which multiple values can be selected|
|`PERCENT_DATA`|Percent values|
|`PHONE_DATA`|Phone numbers. Values can include alphabetic characters. Client applications are responsible for phone number formatting.|
|`PICKLIST_DATA`|Single-select picklists, which provide a set of enumerated values from which only one value can be selected|
|`REFERENCE_DATA`|Cross-references to another object, analogous to a foreign key field|
|`STRING_DATA`|String values|
|`TEXTAREA_DATA`|String values that are displayed as multiline text fields|
|`TIME_DATA`|Time values|
|`URL_DATA`|URL values that are displayed as hyperlinks|

