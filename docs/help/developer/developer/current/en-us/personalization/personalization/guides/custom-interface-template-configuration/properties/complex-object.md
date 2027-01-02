---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6240aa4517188e6c17f1a87892c499518ae28d505a2b38bc22f38435b6598658
title: Complex Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/complex-object.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/complex-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94beccd371d461f357bb9ce8490ac3e85e6b94e796d266b7d3a90aa33d3c2cde
products:
  - Salesforce Personalization
---
# Complex Object

## Complex Types

Configurations can be more complicated groups of fields represented by another TypeScript class. Those classes can have multiple properties and use all the same features of the properties in the parent configuration class.

```typescript
export class ComplexType {
  firstProperty: string;
  secondProperty: number;
}

export class SimpleTemplate implements CampaignTemplateComponent {
  myProperty: ComplexType;
}
```

![Complex](https://developer.salesforce.com/media/interface-template-configuration/Complex.png)

Complex types defined within gears can be used by Templates.

## See Also

- [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/select.md)
- [Arrays](https://developer.salesforce.com/docs/marketing/personalization/arrays.md)
