---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a851df78173bf1a35dd4a291da438acd855b1731a24e5bc29b046e17033e9391
title: Json Query
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-json-query.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-json-query
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 76cc488d46d9cfde9a4ce667d9f51823fb9e7d1b44601ae1faa5680220995ce1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Json Query

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Json Query Action Step to parse Json objects and read individual values or elements from the
object. The result remains available for the rest of the process run as a source variable.

Combine this Action Step with REST Call to further refine the resulting JSON output.

## Properties

- **JsonPath Expression**

  The JsonPath expression. For example, `$.access_token`.

## Inbound Variables

- **Json Object**

  The Json object from which to extract the value using the JsonPath expression. You can select the
  result of a REST Call Action Step to serve as an object.

- **JsonPath Expression**

  The JsonPath expression to specify the value to extract from the object. For example, `$.ID`, to
  extract the value of element `ID` as a result.

## Outbound Variables

- **IsSucceeded** (boolean)

  Shows if the Action Step executed successfully or not.

- **FirstItem** (array)

  Outputs the first element of the array as a string.

- **ArrayCount**

  Indicates the number of elements of the returned array.

## Wizard

Use the Wizard to select the source JSON Object, usually an Inbound Variable containing the result
of a REST Call, and to specify the JsonPath expression to extract values from the object. An empty
result is a valid result and the process continues without considering it as an error.

Use the [JsonPath expression Builder](https://docs.mulesoft.com/rpa-builder/6.6/building-jsonpath-expressions#jsonpath-builder) to simplify
the process of creating the JsonPath expression.

For more information about JSONPath, see [XPath for JSON](https://goessner.net/articles/JsonPath/).

## See Also

- [REST Call](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-network-rest-call)

- [Building JSONPath Expressions](https://docs.mulesoft.com/rpa-builder/6.6/building-jsonpath-expressions)
