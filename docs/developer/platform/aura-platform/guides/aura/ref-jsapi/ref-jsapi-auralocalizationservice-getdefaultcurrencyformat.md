---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b83baa1e5348ac2f0836a441d553d7569c7ff18aac2da437ff3d016d772740cf
title: getDefaultCurrencyFormat()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-getdefaultcurrencyformat.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-getdefaultcurrencyformat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e50833ae0d9174d8b9bb16ee6764e263218fa4e6d754dedc227d1803af7cc76a
products:
  - Salesforce Platform
---

# getDefaultCurrencyFormat()

Returns the default currency format.

## Signature

`getDefaultCurrencyFormat()`

## Returns

**Type: `NumberFormat`** The currency format returned by `$Locale.currencyFormat`.

## Sample Code

```javascript
// Returns $20,000.00
$A.localizationService.getDefaultCurrencyFormat().format(20000);
```

**See Also**  


-   [$Locale](https://developer.salesforce.com/docs/platform/aura-platform/expr/expr-locale-value-provider.md)

