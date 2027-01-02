---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02162a2cf6901392a9479e6079e8d35c18f6f15c052bc592a59724a6751806e
title: getPicklist(objectName, fieldName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-fscplansandgoalsutil-getpicklist.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-fscplansandgoalsutil-getpicklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb46d7f358fe1a6063a549a79ad2c18d2d4c47b5d0562d678d8337691ede8c03
products:
  - Financial Services
---

# `getPicklist(objectName, fieldName)`

This method accepts an object name and picklist field and returns the picklist values.

## API Version

60.0

## Signature

`public static List<Map<String, String>> getPicklist(String objectName, String fieldName)`

## Parameters

- _objectName_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The name of the object that contains the picklist field.

- _fieldName_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The name of the picklist field.

## Return Value

Type: List\<Map\<String, String>>

Returns the values of the specified picklist field.

