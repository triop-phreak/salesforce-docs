---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 71a08e97e264d6658f4963fc63e866331ed8f0d38f8f24b992eada1908637391
title: Validating Documents Against a JSON Schema with the JSON Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/json-module/latest/json-schema-validation.md
canonical_url: https://docs.mulesoft.com/json-module/latest/json-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 135c3a028c72a2d8c1809c30a322bcf34d614819b8049f919d172d8317ca23b3
description: MuleSoft Documentation Site
products:
  - JSON Module
release: "2.5"
latest: true
---
---
product: JSON Module
version: 2.5
is-latest-version: true
---

# Validating Documents Against a JSON Schema with the JSON Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The JSON module **Validate schema** operation (`<json:validate-schema>`) validates that the input
content is compliant with a given JSON schema.

> [!NOTE] Supported schema versions are: Draft 3, Draft 4, Draft 6, Draft 7, Draft 2019-09 and Draft
> 2020-12. Drafts 3 and 4 have a different payload response than the other drafts. The operation can
> encounter memory constraints when loading extensive JSON file.

## Configure Validate Schema Operation in Studio

The **Validate schema** operation looks for the input document at the message payload level.
However, you can supply your own input as well. To validate your schema content, you only provide
either schema or schema content, but not both. You can either upload your file in the **Schema**
field, or manually add the direct schema text content in the **Schema content** field. The following
example shows how to configure the operation in Anypoint Studio:

1.  In your Studio flow, drag the File **Read** operation to the canvas.

2.  Set **Path** to `document.json`.

3.  Set **Target** to `jsonDoc`.

4.  Drag the **Validate schema** operation along side the **Read** operation.

5.  Set **Schema** to `/schema/my-schema.json`.

In the **Configuration XML** editor, the `<json:validate-schema>` configuration looks like this:

```xml
<flow name="process">
    <file:read path="document.json" target="jsonDoc" />
    <json:validate-schema schema="/schema/my-schema.json">
    </json:module:validate-schema>
</flow>
```

Note that you can use the **Validate schema** operation (`<json:validate-schema>`) inside a
Validation module **All** operation (`<validation:all>`).

### Configure Schema Content

In the following example, you configure the **Schema Content** field of the **Validate schema**
operation. Enter in this field the schema text content to validate.

> [!NOTE] To add your schema content, you only provide either schema or schema content, but not
> both. You can either upload your file in the **Schema** field, or manually add the direct schema
> text content in the **Schema content** field.

1.  In Studio, select the **Validate Schema** operation from your flow.

2.  In the **Schema Content** field, enter the schema content to validate, for example:

```xml
{
   “$schema”: “http://json-schema.org/draft-04/schema#”,
   “type”: “array”,
   “items”: {
    “type”: “object”,
    “properties”: {
     “a”: {
      “type”: “string”,
      “minLength”: 0,
      “maxLength”: 255
      },
     “b”: {
      “type”: “string”,
      “minLength”: 0,
      “maxLength”: 255
     }
    },
    “not”: {“required”:[“c”]}
   }
  }
```

![Schema content field set to the schema content to validate](/mulesoft/current/en-us/json-module/latest/_images/json-schema-content-1.png)

## Handling a Validation Error

If the validation is successful, the flow continues to the next operation. If the validation fails,
the Mule app returns a `JSON:SCHEMA_NOT_HONOURED` error. The validation can fail because of a number
of reasons, such as the input JSON document does not adhere to its schema. The error description
contains a JSON array of objects. Each of those objects contain information about each found error.

For example, consider the following JSON input:

Invalid JSON

```json
[{ "a": "", "b": "" }, { "a": "", "b": "" }, { "a": "" }, { "a": "", "b": "" }, { "b": "" }]
```

Also, consider the following JSON schema:

JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-04/schema#",
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "a": {
        "type": "string",
        "minLength": 1,
        "maxLength": 255
      },
      "b": {
        "type": "string",
        "minLength": 1,
        "maxLength": 255
      }
    },
    "required": ["a", "b"]
  }
}
```

The input JSON is invalid because both `a` and `b` string attributes are required ("required":
\["a", "b"\]). Both string attributes need to be of at least one character long.

JSON module provides a detailed error response that returns an array of validation errors.
Additionally, if the validation fails, you can append the report to a file, by using the File
**Write** operation as follows :

```xml
<flow name="validate">
    <try>
        <json:validate-schema schema="/schema/object-array-schema.json" />
        <error-handler>
            <on-error-propagate type="JSON:SCHEMA_NOT_HONOURED">
                <file:write config-ref="file" path="errors/jsonSchemas.json" mode="APPEND">
                    <file:content>#[error.errorMessage.payload]</file:content>
                </file:write>
            </on-error-propagate>
        </error-handler>
    </try>
</flow>
```

The following JSON content shows the array of validation errors added to the report file:

```json
[
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/a"
    },
    "instance": {
      "pointer": "/0/a"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/b"
    },
    "instance": {
      "pointer": "/0/b"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/a"
    },
    "instance": {
      "pointer": "/1/a"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/b"
    },
    "instance": {
      "pointer": "/1/b"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items"
    },
    "instance": {
      "pointer": "/2"
    },
    "domain": "validation",
    "keyword": "required",
    "message": "object has missing required properties ([\"b\"])",
    "required": ["a", "b"],
    "missing": ["b"]
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/a"
    },
    "instance": {
      "pointer": "/2/a"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/a"
    },
    "instance": {
      "pointer": "/3/a"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/b"
    },
    "instance": {
      "pointer": "/3/b"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items"
    },
    "instance": {
      "pointer": "/4"
    },
    "domain": "validation",
    "keyword": "required",
    "message": "object has missing required properties ([\"a\"])",
    "required": ["a", "b"],
    "missing": ["a"]
  },
  {
    "level": "error",
    "schema": {
      "loadingURI": "file:/schema/object-array-schema.json#",
      "pointer": "/items/properties/b"
    },
    "instance": {
      "pointer": "/4/b"
    },
    "domain": "validation",
    "keyword": "minLength",
    "message": "string \"\" is too short (length: 0, required minimum: 1)",
    "value": "",
    "found": 0,
    "minLength": 1
  }
]
```

## Schema Redirections

Some JSON schemas might reference other schemas through a public URI. However, you might not want to
fetch those schemas from the internet, mainly for performance and security reasons.

The solution to that problem is to include all the main and referenced schemas in your application.
However, this solution generates a new problem: You need to make the original schema point to your
local schemas instead of the public ones.

To help with this problem, the module has the concept of schema redirects, which lets you replace an
external reference with a local one, without the need to modify the schema itself:

```xml
<flow name="process">
    <json:validate-schema schema="/schema/my-schema.json">
        <json:schema-redirects>
            <json:schema-redirect from="http://mule.org/schemas/fstab.json" to="schema/fstab.json"/>
        </json:schema-redirects>
    </json:validate-schema>
</flow>
```

The example above redirects the schema at
`[http://mule.org/schemas/fstab.json](http://mule.org/schemas/fstab.json)` with one shipped inside
your application with the path `schema/fstab.json`

## Additional Options

The validator contains additional options, such as whether to allow duplicate keys or not, how to
treat dereferencing, and so on.

For complete details, see [JSON Module Documentation Reference](https://docs.mulesoft.com/json-module/latest/json-reference).

## See Also

- [JSON Module Overview](https://docs.mulesoft.com/json-module/latest/)
