---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1093c23450d218f777f4a1d7d6a2ee1f85b4bc9962e1beac46524f6a8984e33b
title: formatCurrency()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-formatcurrency.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-formatcurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d91df059ce445ce0c14769b269ae3542b35e815877a9319d41fb26de916a2f7
products:
  - Salesforce Platform
---

# formatCurrency()

Returns a currency number based on the default currency format.

## Signature

`formatCurrency (number number)`

## Parameters

**_number_:** Type: `number`. The currency number to format.

## Returns

**Type: `number`** The formatted currency.

## Sample Code

```javascript
var curr = 123.45;
// Returns $123.45
$A.localizationService.formatCurrency(curr);
```

