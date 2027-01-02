---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3785b84a4322f43f5c5f9158407828da3c6f16cefdf021d19c00e3b56e8536c4
title: Multiselect Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/multi-select.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/multi-select.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aed656b0ce5e82bcb1b70d8953d1b8f1fb368b0cdfb79124861b129de46e3d2
products:
  - Salesforce Personalization
---
# Multiselect Property

## Simple Multiselect

Multiselect input properties are configured similarly to [Select Properties](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md) by using an `@options`, `@lookupOptions`, or `@searchOptions` decorator. The only difference is that the property value for a Multiselect property input is defined as an array.

```typescript
export class SimpleTemplate implements CampaignTemplate {
  @options(["First Option", "Second Option", "Third Option"])
  myOptionProperty: string[];
}
```

![Multiselect](https://developer.salesforce.com/media/interface-template-configuration/MultiSelect.png)

---

## Complex Types As Option Values

You can also configure Multiselect input properties using Complex Types as option values.

```typescript
export class ComplexType {
  firstProperty: string;
  secondProperty: number;
  label: string;
}

export class SimpleTemplate implements CampaignTemplate {
  @options([
    { firstProperty: "one", secondProperty: 1, label: "First Option" },
    { firstProperty: "two", secondProperty: 2, label: "Second Option" },
    { firstProperty: "three", secondProperty: 3, label: "Third Option" },
  ])
  myOptionProperty: ComplexType[];
}
```

![Multi Select](https://developer.salesforce.com/media/interface-template-configuration/MultiSelect.png)

## Dynamic Option Values

An example of a multiselect with dynamic options.

```typescript
export class SegmentReference {
  value: string;
  label: string;
}

export class SegmentLookup implements Lookup<SegmentReference> {
  lookup(context: GearLifecycleContext): SegmentReference[] {
    let segments = context.services.config.findSegments("User");

    return segments.map((segment) => {
      return <SegmentReference>{ value: segment.id, label: segment.name };
    });
  }
}

export class SimpleTemplate implements CampaignTemplate {
  @lookupOptions(() => new SegmentLookup())
  segment: SegmentReference[];
}
```

![Multiselect](https://developer.salesforce.com/media/interface-template-configuration/MultiSelect2.png)
