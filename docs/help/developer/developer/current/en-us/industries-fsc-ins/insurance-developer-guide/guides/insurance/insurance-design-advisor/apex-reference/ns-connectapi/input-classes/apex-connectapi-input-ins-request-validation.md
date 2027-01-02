---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2cb68d97157e8bd7576d14eabaf4514ab22d01ad8cb240fe309291fffb347c3
title: ConnectApi.InsRequestValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-request-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-request-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36cd61f6499c2384d6081cca0ac4d4212dbecc61157497fc71806ac95572434a
products:
  - Insurance
---

# ConnectApi.InsRequestValidationInputRepresentation

Input representation that specifies the insurance Connect API path and serialized JSON request body to validate against the product model.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiPath`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Path of the insurance Connect API request to validate. Supported values are `insurance/quotes` and `insurance/product-rating`. Requests for unsupported API paths return a valid response with an informational message.|Required|68.0|
|`requestBody`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Serialized JSON string to validate. The API parses the data and checks product codes, attributes, hierarchy, and instance keys against the org’s product model. The string must be valid JSON.|Required|68.0|

