---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28528ba084a94d17e873bf1707e02b3173602927df10d6da4a7a6b67fbf2bddb
title: Select Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/select.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/select.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21b2d582ba05397c3eb627b90f545b20c0580e64571ee8689e97231e097cacb7
products:
  - Salesforce Personalization
---
# Select Property

## Basic Dropdown

See Enumerated values within [String](https://developer.salesforce.com/docs/marketing/personalization/guide/string.md) and [Number](https://developer.salesforce.com/docs/marketing/personalization/guide/number.md).

---

## Complex Types As Option Values

Static values for complex configurations can be defined such that they appear as options within a dropdown menu by using the `@options` decorator. If the complex type contains a `label` property, it is used for the option's label.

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
  ])
  myOptionProperty: ComplexType;
}
```

![Complex Dropdown](https://developer.salesforce.com/media/interface-template-configuration/ComplexSelect.png)

---

## Simple Dynamic Option Values

Dynamic options can be loaded using the `@lookupOptions` decorator. If the options value is a string, the value is used as the label.

```typescript
export class ItemTypeLookup implements Lookup<string> {
    lookup(context: GearLifecycleContext): string[] {
        return context.services.config.findEnabledItemTypes();
    }
}

export class SimpleTemplate implements CampaignTemplate {}
    @lookupOptions(() => new ItemTypeLookup())
    itemType : string;
}
```

![Dynamic Dropdown](https://developer.salesforce.com/media/interface-template-configuration/DynamicSelect1.png)

---

## Dynamic Option Values

If the class has a `label` property, this property is displayed in the dropdown.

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
  segment: SegmentReference;
}
```

![Dynamic Dropdown](https://developer.salesforce.com/media/interface-template-configuration/DynamicSelect2.png)

---

## Dynamic Option Values With Configuration

The `Lookup` class can pass data via a constructor to configure what the lookup method returns as options.

```typescript
type CustomerType = "User" | "Account";

export class SegmentReference {
  value: string;
  label: string;
}

export class SegmentLookup implements Lookup<SegmentReference> {
  customerType: CustomerType = "User";

  constructor(customerType: CustomerType) {
    this.customerType = customerType;
  }

  lookup(context: GearLifecycleContext): SegmentReference[] {
    if (!!this.customerType) {
      let segments = context.services.config.findSegments(this.customerType);

      return segments.map((segment) => {
        return <SegmentReference>{ value: segment.id, label: segment.name };
      });
    }
  }
}

export class SimpleTemplate implements CampaignTemplate {
  customerType: CustomerType;

  @lookupOptions((self) => new SegmentLookup(self?.customerType))
  segment: SegmentReference;
}
```

![Dynamic Dropdown](https://developer.salesforce.com/media/interface-template-configuration/DynamicSelect3.png)

---

## Searchable Options

The `@searchOptions` decorator works similarly to `@lookupOptions`. The difference is that `@searchOptions` provides a search string that can be used to filter applicable options.

```typescript
export class CityReference {
  value: City;
  label: string;
  searchString: string;
}

export class CitySearch implements Search<CityReference> {
  search(context: GearLifecycleContext, searchString: string): CityReference[] {
    if (searchString) {
      let cities: City[] = context.services.geography.searchCities(searchString);
      return cities.map((c) => {
        return <CityReference>{ label: c.longName(), value: c };
      });
    }
  }
}

export class SimpleTemplate implements CampaignTemplate {
  @searchOptions(() => new CitySearch())
  city: CityReference;
}
```

![Dynamic Dropdown](https://developer.salesforce.com/media/interface-template-configuration/DynamicSelect4.png)
