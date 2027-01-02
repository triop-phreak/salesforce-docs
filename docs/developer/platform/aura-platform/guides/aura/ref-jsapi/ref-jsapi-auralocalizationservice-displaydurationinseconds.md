---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad674e353356415e7a5a41c27a7ffd2ccd5e2134e06477c9eb837c42a3707e38
title: displayDurationInSeconds()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-displaydurationinseconds.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-displaydurationinseconds.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65abf710146b3642cf57e0800c5d74f3c31e98cb8e67f48191e1e60e31e26c18
products:
  - Salesforce Platform
---

# displayDurationInSeconds()

Displays a length of time in seconds.

## Signature

`displayDurationInSeconds (Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The length of time in seconds.

## Sample Code

```javascript
var dur = $A.localizationService.duration(60, 'minutes');
// Returns 3600
var length = $A.localizationService.displayDurationInSeconds(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

