---
product: DataWeave
version: 2.13
is-latest-version: true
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

- [Output Self-closing XML tags](dataweave-cookbook-output-self-closing-xml-tags)

- [Insert an Attribute into an XML Tag](dataweave-cookbook-insert-attribute)

## See Also

- [DataWeave Selectors](dataweave-selectors)

- [DataWeave Cookbook](dataweave-cookbook)
