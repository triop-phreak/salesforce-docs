---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ad7bc3cd4fa84e882c307995c24655f4994456969acd13e17fcf3be62d04aca
title: Expression Set Custom Element Parameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-custom-element-parameter-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-custom-element-parameter-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7294ddc0e890a510047b5ee304beb24d54b78b67fc5a9edb1e72708b0291f91
products:
  - Industry Solutions
---

# Expression Set Custom Element Parameter

Output representation of a custom element parameter in an expression set.

| Property Name | Type    | Description                                                                                                                                                                                       | Filter Group and Version | Available Version |
| ------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `input`       | Boolean | Indicates whether the custom element parameter is an input parameter (`true`) or not (`false`).                                                                                                   | Small, 58.0              | 58.0              |
| `name`        | String  | Name of the custom element parameter.                                                                                                                                                             | Small, 58.0              | 58.0              |
| `output`      | Boolean | Indicates whether the custom element parameter is an output parameter (`true`) or not (`false`).                                                                                                  | Small, 58.0              | 58.0              |
| `type`        | String  | Type of custom element parameter. <br>Valid values are:<br><ul><li>`Formula`</li><li>`Literal`</li><li>`Lookup`</li><li>`Parameter`</li><li>`Picklist`</li></ul>The default value is `Parameter`. | Small, 58.0              | 58.0              |
| `value`       | String  | Name of the expression set variable.                                                                                                                                                              | Small, 58.0              | 58.0              |
