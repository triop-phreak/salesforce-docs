---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afb9682e487f711d421131cae6aca3db8c5ace5ca4923b8f86751aa55c7088bd
title: getDefaultNumberFormat()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-getdefaultnumberformat.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-getdefaultnumberformat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c916d54003712d361e418cd3ef9261f1359c7a94decc2effe12ba0fd8b02ed3a
products:
  - Salesforce Platform
---

# getDefaultNumberFormat()

Returns the default `NumberFormat` object.

## Signature

`getDefaultNumberFormat()`

## Returns

**Type: `NumberFormat`** The number format returned by `$Locale.numberFormat`.

## Sample Code

```javascript
// Returns 20,000.123
$A.localizationService.getDefaultNumberFormat().format(20000.123);
```

**See Also**  


-   [$Locale](https://developer.salesforce.com/docs/platform/aura-platform/expr/expr-locale-value-provider.md)

