---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3619919f17edb4d5fced680216dab35a474a3b48f40ad4d0aab2de530cae273
title: String Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/string.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/string.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d8445fe747bbc352650b00eca1b0847ce07442f4f451709127d8bddfc833a3
products:
  - Salesforce Personalization
---
# String Property

## Simple Text Input

A basic text input.

```typescript
simpleTextProperty: string = "This is the default text";
```

![Simple Text Property](https://developer.salesforce.com/media/interface-template-configuration/SimpleText.png)

---

## Enumerated Values

A static list of options can be provided using the TypeScript _String Literal_ type system. Doing so provides a dropdown menu with the options.

```typescript
simpleOption: "First Option" | "Second Option" | "Third Option";
```

Alternatively, a static list of options can be provided using an `@options` decorator.

```typescript
@options(["First Option", "Second Option", "Third Option"])
simpleOption: string;
```

![Simple Option](https://developer.salesforce.com/media/interface-template-configuration/SimpleOption.png)

See [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md) for more complex dropdown examples.

## Multi-Valued Properties

Simple fields can be made multi-valued capable by simply declaring their field types to be arrays.

```typescript
@options(["First Option", "Second Option", "Third Option", "Fourth Option"])
simpleOption: string[];
```

![Multi-valued Property](https://developer.salesforce.com/media/interface-template-configuration/multivalued-simple-property.png)

## Literal Types

For strong typing in your code, you can also use string literal types, including in array based multi-valued properties.

These values provide the available options to a dropdown just as the `@options` decorator.

```typescript
unionType: ("Alpha" | "Beta" | "Gamma" | "Delta" )[];
```

![Literal Type Property](https://developer.salesforce.com/media/interface-template-configuration/union-types.png)

---

## Rich Text Input

Provides a rich text editor that outputs its value as a string of HTML.

```typescript
@richText(true)
richTextProperty : string = "Example <span style='font-weight:bold;'>Rich Text</span> Content";
```

![Rich Text](https://developer.salesforce.com/media/interface-template-configuration/RichText.png)

---

## See Also

- [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md)
- [Static Values](https://developer.salesforce.com/docs/marketing/personalization/static-values.md)
- [Arrays](https://developer.salesforce.com/docs/marketing/personalization/arrays.md)
