---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfb0ef60e87d87e794499adee82d040dfa90fbb34e0d86b0b5a4a3de2347d8f5
title: Arrays
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/arrays.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/arrays.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb3b4297202fa5b37f40e693a1e6f565e921721619d074e72cff95ec76ecceed
products:
  - Salesforce Personalization
---
# Arrays

Certain properties can be declared as an array, allowing the input to be multi-select. Doing so returns all selected values within an array.

| Property Type  | Supported As Array |
| -------------- | ------------------ |
| boolean        | No                 |
| string         | Yes                |
| number         | Yes                |
| Color          | No                 |
| Complex Object | Yes                |
| Select         | Yes                |
| Typed List     | No                 |

---

## Simple Types

Simple types can be put into multi-value arrays by simply making them arrays.

```typescript
    names: string[];
```

![Array Input](https://developer.salesforce.com/media/interface-template-configuration/ArrayInput.png)

String literal types can also be used as multi-value to provide the end user with a set of options of which multiple can be selected.

```typescript
    names: ("Alpha"|"Beta"|"Gamma"|"Delta")[];
```

![Array Select](https://developer.salesforce.com/media/interface-template-configuration/ArraySelect.png)

---

## Arrays of Complex Objects

Configurations can also be arrays of complex objects. You can use these arrays to permit the user to create a list of configured objects. When used in combination with the `@tabular` decorator, it is possible to create table structured inputs.

```typescript
export class LTVBands {
  label: string;
  minimumLtv: number;
}

export class LifecyclesLifecycle implements GearLifecycle {
  @tabular()
  valueBands: LTVBands[];
}
```

![Array Complex](https://developer.salesforce.com/media/interface-template-configuration/ArrayComplex.png)
