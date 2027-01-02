---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4684b20503fc8855fc6b1e787ab052fd0437fba64604013694033e56457f9b74
title: Number Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/number.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce77d8efc393623e624de0be65d03b0d16422b80d0411d6c93d0855ea96bac4
products:
  - Salesforce Personalization
---
# Number Property

## Simple Number Input

A basic numeric input.

```typescript
simpleNumberProperty: number = 0;
```

![Simple Number Property](https://developer.salesforce.com/media/interface-template-configuration/SimpleNumber.png)

---

## Units Decorator

Units can be displayed next to a numeric input using the `@units` decorator.

```typescript
@units("days")
campaignDelay : number = 7;
```

![Units](https://developer.salesforce.com/media/interface-template-configuration/Units.png)

---

## Enumerated Values

A static list of options can be provided using the TypeScript _String Literal_ type system. Doing so provides a dropdown menu with the options.

```typescript
simpleOption: 0 | 5 | 10;
```

For more complex dropdown examples, see [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md).

---

## See Also

- [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md)
- [Arrays](https://developer.salesforce.com/docs/marketing/personalization/arrays.md)
