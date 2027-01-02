---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22edc35661f4c10172f95beeb92d062890ab2b24f54433d4489e042b600515ff
title: displayDuration()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-displayduration.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-displayduration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dea4532393b7c310061680f242635c23a5082446f1b22d6be7a942eb4792fa17
products:
  - Salesforce Platform
---

# displayDuration()

Displays a length of time.

## Signature

`displayDuration (Duration duration, boolean withSuffix)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

**_withSuffix_:** Type: `boolean`. If `true`, returns value with a suffix matching the unit of the _duration_ parameter.

## Returns

**Type: `String`** The length of time.

## Sample Code

```javascript
var dur = $A.localizationService.duration(1, 'day');
// Returns "a day"
var length = $A.localizationService.displayDuration(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

