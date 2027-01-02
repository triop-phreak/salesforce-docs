---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ac47b38da1e0c0ae511ae0db0552ae2387673c5de3277f6a2c380588b53601f
title: displayDurationInMinutes()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-displaydurationinminutes.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-displaydurationinminutes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d517031b175968255008ad6e30f274b9dc61fadb730cc5a13f12f34411bc1bb
products:
  - Salesforce Platform
---

# displayDurationInMinutes()

Displays a length of time in minutes.

## Signature

`displayDurationInMinutes (Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The length of time in minutes.

## Sample Code

```javascript
var dur = $A.localizationService.duration(1, 'hour');
// Returns 60
var length = $A.localizationService.displayDurationInMinutes(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

