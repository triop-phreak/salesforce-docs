---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fe7424b395c5a2951a166428702e49c6f53b3b6158874895cd80233243c1928
title: Format According to Type
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dataweave-cookbook-format-according-to-type.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-format-according-to-type
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd00e8a28eb7661ff62fe5b64770184ec8710eb2177693160f752ec38d080ea7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
keywords: studio, anypoint, transform, transformer, format, aggregate, rename, split, filter convert, xml, json, csv, pojo, java object, metadata, dataweave, data weave, datamapper, dwl, dfl, dw, output structure, input structure, map, mapping
---

# Format According to Type

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This DataWeave example applies changes to the keys in an object, depending on the type of their
corresponding values. When the element is an array, the keys are pluralized. When it’s a number,
they are set to camel case. In any other case they are capitalized.

The example uses:

- `mapObject` to go through each element in the payload.

- `if` to check that an element is of a given type.

- `camelize` from the String library to apply a camel case format to strings (all words stringed
  together, using upper case letters to mark separations).

- `capitalize` from the String library to apply a capitalized format to strings (all words are
  separate and start with an upper case letter).

- `pluralize` from the String library to change singular words into plural.

DataWeave Script:

```dataweave
%dw 2.0
import * from dw::core::Strings
output application/json
---
payload mapObject ((elementValue, elementKey) -> {
  (if (elementValue is Array)
      pluralize(elementKey)
    else if(elementValue is Number)
      camelize(elementKey)
    else capitalize(elementKey)) : elementValue
})
```

Input JSON Payload:

```json
{
  "VersionNo": 1.6,
  "StoreOfOrigin": "SFO",
  "Item": [
    {
      "ID": "34546315801",
      "DeliveryMethod": "AIR",
      "Quantity": 8
    },
    {
      "ID": "56722087289",
      "Boxes": 3,
      "DeliveryMethod": "GROUND",
      "Quantity": 2
    }
  ]
}
```

Output JSON:

```json
{
  "versionNo": 1.6,
  "Store Of Origin": "SFO",
  "Items": [
    {
      "ID": "34546315801",
      "DeliveryMethod": "AIR",
      "Quantity": 8
    },
    {
      "ID": "56722087289",
      "Boxes": 3,
      "DeliveryMethod": "GROUND",
      "Quantity": 2
    }
  ]
}
```

## Related Examples

- [Output Self-closing XML tags](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-output-self-closing-xml-tags)

- [Insert an Attribute into an XML Tag](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook-insert-attribute)

## See Also

- [DataWeave Selectors](https://docs.mulesoft.com/dataweave/2.4/dataweave-selectors)

- [DataWeave Cookbook](https://docs.mulesoft.com/dataweave/2.4/dataweave-cookbook)
