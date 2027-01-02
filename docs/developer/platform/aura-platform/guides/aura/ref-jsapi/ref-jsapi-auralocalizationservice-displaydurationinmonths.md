---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2eae3c06cfdbb3e1268a61fbdbef215a4ec622890a01725ce9ce3fca1eac98ec
title: displayDurationInMonths()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-displaydurationinmonths.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-displaydurationinmonths.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3878cd969391ac4d94c35dff35425ece18dd62f1d0803dc29be780468daca588
products:
  - Salesforce Platform
---

# displayDurationInMonths()

Displays a length of time in months.

## Signature

`displayDurationInMonths (Duration duration)`

## Parameters

**_duration_:** Type: `Duration`. The duration object returned by `$A.localizationService.duration`.

## Returns

**Type: `number`** The length of time in months.

## Sample Code

```javascript
var dur = $A.localizationService.duration(60, 'day');
// Returns 1.971293
var length = $A.localizationService.displayDurationInMonths(dur);
```

**See Also**  


-   [duration()](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-duration.md)

