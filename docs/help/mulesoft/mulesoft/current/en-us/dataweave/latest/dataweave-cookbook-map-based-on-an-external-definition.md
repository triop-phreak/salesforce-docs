---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e39e548ec7d8d903ff382a077b0251bf168d63767f9a19e4f26ea9705525330
title: Dynamically Map Based on a Definition
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dataweave-cookbook-map-based-on-an-external-definition.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook-map-based-on-an-external-definition
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4912553d282f39cdfdaa30db8506d0ceea5e989b2b6d5c6170751024e6a847a2
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
keywords: studio, anypoint, transform, transformer, format, aggregate, rename, split, filter convert, xml, json, csv, pojo, java object, metadata, dataweave, data weave, datamapper, dwl, dfl, dw, output structure, input structure, map, mapping
---

# Dynamically Map Based on a Definition

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can create a transformation that can dynamically change what it does depending on a definition
input. This DataWeave example receives both a payload input, and a variable named `mappings` that
specifies how to rename each field and what default value to use in each.

The example uses the following:

- A `map` function to go through all of the elements in the input array. Also a second `map`
  function to go through each field in each element.

- A custom function that applies the changes specified in the `mappings` variable.

- `default` to set a default value, that comes from the `mappings` variable.

DataWeave Script:

%dw 2.0 output application/json var applyMapping = (in, mappingsDef) -> ( mappingsDef map (def) -> {
(def.target) : in\[def.source\] default def."default" } )
---

payload.sfdc\_users.\*sfdc\_user map (user) -> ( applyMapping(user, vars.mappings) )

Input XML Payload:

```xml
<sfdc_users>
    <sfdc_user>
      <sfdc_name>Mariano</sfdc_name>
      <sfdc_last_name>Achaval</sfdc_last_name>
      <sfdc_employee>true</sfdc_employee>
    </sfdc_user>
    <sfdc_user>
      <sfdc_name>Julian</sfdc_name>
      <sfdc_last_name>Esevich</sfdc_last_name>
      <sfdc_employee>true</sfdc_employee>
    </sfdc_user>
    <sfdc_user>
      <sfdc_name>Leandro</sfdc_name>
      <sfdc_last_name>Shokida</sfdc_last_name>
    </sfdc_user>
</sfdc_users>
```

Input JSON Mule Event Variable (`vars.mappings`):

```json
[
  {
    "source": "sfdc_name",
    "target": "name",
    "default": "---"
  },
  {
    "source": "sfdc_last_name",
    "target": "lastName",
    "default": "---"
  },
  {
    "source": "sfdc_employee",
    "target": "user",
    "default": true
  }
]
```

Output JSON:

```json
[
  [{ "name": "Mariano" }, { "lastName": "Achaval" }, { "user": "true" }],
  [{ "name": "Julian" }, { "lastName": "Esevich" }, { "user": "true" }],
  [{ "name": "Leandro" }, { "lastName": "Shokida" }, { "user": true }]
]
```

## Related Examples

- [Rename Keys](https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook-rename-keys)

- [Exclude Fields from the Output](https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook-exclude-field)

- [Output a Field When Present](https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook-output-a-field-when-present)

## See Also

- [DataWeave Selectors](https://docs.mulesoft.com/dataweave/latest/dataweave-selectors)

- [DataWeave Cookbook](https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook)
