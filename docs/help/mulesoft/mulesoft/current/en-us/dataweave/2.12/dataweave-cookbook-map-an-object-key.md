---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b36c8e6950e6c5d43df3b2a367b4d077ffca8c80b778cb84c0cbe13754e181b4
title: Map Objects Key
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dataweave-cookbook-map-an-object-key.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-map-an-object-key
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 089e42192de15e630e3d2443af5194e6df5069db94c4a8bb2b6fad2f6d49e442
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
keywords: studio, anypoint, transform, transformer, format, aggregate, rename, split, filter convert, json, metadata, dataweave, data weave, datamapper, dwl, dfl, dw, output structure, input structure, map, mapping, as
---

# Map Objects Key

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This DataWeave example uses the `mapObject` function to iterate through an array of objects and
appends a new object that matches the value of the specified criteria.

The input consists of a JSON object with sheets. The value of every sheet (for example, `(sheet)1`,
`(sheet)2`) is an array of objects. The DataWeave script adds another object `append` as the last
item to the matched sheet array if the sheet number equals to the value of the `Id` key of the
`append` object. The example uses the function `fun extractNumber` to extract the sheet number from
the sheet page name `pageName`. Then the DataWeave function `mapObject` iterates over every sheet in
the root, and if the `extractNumber` equals to the `append.Id` value, the function adds the `append`
object to the matched sheet object.

DataWeave Script:

```dataweave
%dw 2.0
output application/json

var append =
    {
    "Id": "2",
    "Access": "4444",
    "Subteam": "1",
    }

fun extractNumber(pageName: Key) =
     (pageName as String match  /\(sheet\)([0-9]+)/)[1]
---
payload mapObject ((value, key, index) -> do {
        if(extractNumber(key) == append.Id)
            {(key): value << append}
         else
            {(key): value}
})
```

Input JSON Payload:

```json
{
  "(sheet)1": [
    {
      "Id": 1.0,
      "Team": "Mule",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 12431
    }
  ],
  "(sheet)2": [
    {
      "Id": 2.0,
      "Team": "Max",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 81243
    },
    {
      "Id": 2.0,
      "Team": "Max Mule",
      "timestamp": "2019-09-26T18:00:54",
      "Access": 67676
    }
  ]
}
```

Output JSON:

```json
{
  "(sheet)1": [
    {
      "Id": 1.0,
      "Team": "Mule",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 12431
    }
  ],
  "(sheet)2": [
    {
      "Id": 2.0,
      "Team": "Max",
      "timestamp": "2019-09-26T16:37:54",
      "Access": 81243
    },
    {
      "Id": 2.0,
      "Team": "Max Mule",
      "timestamp": "2019-09-26T18:00:54",
      "Access": 67676
    },
    {
      "Id": "2",
      "Access": "4444",
      "Subteam": "1"
    }
  ]
}
```

## Related Examples

- [Map Data with DataWeave](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-map)

- [Map Object Elements as an Array](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-map-object-elements-as-an-array)

- [Extract Data](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-extract-data)

- [Transform XML to JSON](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-perform-basic-transformation)

- [Rename Keys](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook-rename-keys)

## See Also

- [DataWeave Types](https://docs.mulesoft.com/dataweave/2.12/dataweave-types)

- [DataWeave Selectors](https://docs.mulesoft.com/dataweave/2.12/dataweave-selectors)

- [DataWeave Cookbook](https://docs.mulesoft.com/dataweave/2.12/dataweave-cookbook)
