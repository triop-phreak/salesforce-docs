---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f22f094fd6077ffa7a7a7ee6c1db3a3f14da6243b47719375b781deab8144936
title: Color Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/color.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/color.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f71be6bcd4591d1e3bbbd87b7565158e87e2fac99f9ebb6a7b4cf19e6e640f21
products:
  - Salesforce Personalization
---
# Color Property

## Color Picker

A basic color picker input.

```typescript
colorProperty: Color;
```

![Color Picker](https://developer.salesforce.com/media/interface-template-configuration/Color.png)

The value returned from the selection contains both the hex value and the RGB value.

The object structure is as follows:

```typescript
{
  hex: string;
  a: number;
  b: number;
  g: number;
  r: number;
}
```
