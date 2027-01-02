---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43cb9d77339ca5fe380bdded79021d7702ce0ce41778519cb8f95333e75fd4e8
title: displayDurationInHours()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-displaydurationinhours.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-displaydurationinhours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05059a575f813472293ad6ceaf390f79e7424e7008062070bdc0432a7eaec93e
products:
  - Salesforce Platform
---

# displayDurationInHours()

Displays a length of time in hours.

## Signature

`displayDurationInHours (Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The length of time in hours.

## Sample Code

```javascript
var dur = $A.localizationService.duration(2, 'day');
// Returns 48
var length = $A.localizationService.displayDurationInHours(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

