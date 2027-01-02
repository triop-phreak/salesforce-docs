---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9b0658b7a8736ee28ecc33520ec3005078bbcb454b0697d4e4df73e530c7cd4
title: getSecondsInDuration()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-getsecondsinduration.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-getsecondsinduration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a0f3a94b35a454375dac1775341076fc93f0c00ba1184f35d9fffbb5b835315
products:
  - Salesforce Platform
---

# getSecondsInDuration()

Returns the number of seconds in a duration.

## Signature

`getSecondsInDuration(Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The number of seconds in the duration.

## Sample Code

```javascript
var dur = $A.localizationService.duration(3000, 'millisecond');
// Returns 3
$A.localizationService.getSecondsInDuration(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

