---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b56e21c37849a67627a2035721af49a0229c548548f8495469c2b8d635f95ec
title: SOAPType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-schema/soaptype/apex-enum-schema-soaptype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-schema-soaptype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 786e630f966dfb52d8e25d8fd15965f090a426061e5fd93435ee791b5f2b2de5
products:
  - Salesforce Platform
---

# SOAPType Enum

A `Schema.SOAPType` enum value is returned by the field describe result `getSoapType` method.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)



|Type Field Value|What the Field Object Contains|
|----------------|------------------------------|
|`anytype`|Any value of the following types: `String`, `Boolean`, `Integer`, `Double`, `ID`, `Date` or `DateTime`.|
|`base64binary`|Base64-encoded arbitrary binary data (of type base64Binary)|
|`Boolean`|Boolean (`true` or `false`) values|
|`Date`|Date values|
|`DateTime`|DateTime values|
|`Double`|Double values|
|`ID`|Primary key field for an object|
|`Integer`|Integer values|
|`String`|String values|
|`Time`|Time values|

## Usage

To programmatically retrieve the list of valid SOAPType enum values, use this code sample.


```apex
system.debug(SoapType.values().size()); //Gets the number of supported values
for (SoapType st : SoapType.values()) system.debug(st);
```

For more information, see [SOAPTypes](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_describesobjects_describesobjectresult.htm#soaptype_topic) in the *SOAP API Developer Guide*. For more information about the methods shared by all enums, see [Enum Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/enum/apex-methods-system-enum.md).

