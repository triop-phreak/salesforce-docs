---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9b2311652ed2b2d6f1fc0280a14de7771f95e1305dd7537ab010c35b1f38821
title: getDaysInDuration()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-getdaysinduration.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-getdaysinduration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0694794c3e817143cd0f386eee23403315f77edb46d8578fb3c3fc1cfc4c75a6
products:
  - Salesforce Platform
---

# getDaysInDuration()

Returns the number of days in a duration.

## Signature

`getDaysInDuration(Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The number of days in the duration.

## Sample Code

```javascript
var dur = $A.localizationService.duration(48, 'hour');
// Returns 2, the number of days for the given duration
$A.localizationService.getDaysInDuration(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

