---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a0f6e96001e9a97aa3ec5e54ea1855c9980f06f45efbf718b4b954501780a99
title: JSONToken Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/jsontoken/apex-enum-system-jsontoken.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-jsontoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3556793e455234637d73ac3dd260480c420eb61000f424f0dc41608c113e1c18
products:
  - Salesforce Platform
---

# JSONToken Enum

Contains all token values used for parsing JSON content.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)



|Enum Value|Description|
|----------|-----------|
|END_ARRAY|The ending of an array value. This token is returned when ']' is encountered.|
|END_OBJECT|The ending of an object value. This token is returned when '}' is encountered.|
|FIELD_NAME|A string token that is a field name.|
|NOT_AVAILABLE|The requested token isn't available.|
|START_ARRAY|The start of an array value. This token is returned when '[' is encountered.|
|START_OBJECT|The start of an object value. This token is returned when '{' is encountered.|
|VALUE_EMBEDDED_OBJECT|An embedded object that isn't accessible as a typical object structure that includes the start and end object tokens START_OBJECT and END_OBJECT but is represented as a raw object.|
|VALUE_FALSE|The literal “false” value.|
|VALUE_NULL|The literal “null” value.|
|VALUE_NUMBER_FLOAT|A float value.|
|VALUE_NUMBER_INT|An integer value.|
|VALUE_STRING|A string value.|
|VALUE_TRUE|A value that corresponds to the “true” string literal.|

