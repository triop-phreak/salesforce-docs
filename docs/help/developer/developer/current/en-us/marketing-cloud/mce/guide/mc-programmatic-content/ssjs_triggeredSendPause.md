---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98ca157d81605a8aee892b1966997fb14515a5cd1e86a9de7f7cfe3360376b36
title: Pause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendPause.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendPause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c84f5df707dab20f75134b4a7ed371decefe079c5d857671d73e5ccd2118e100
products:
  - Marketing Cloud Engagement
---
# Pause

Pauses a triggered send and returns a status.

## Syntax

`Pause()`

## Example

To use the `Pause()` function, you must first initialize the triggered send object. Next, call the `Pause()` function on the initialized object.

```js
var tsd = TriggeredSend.Init("triggeredSend");
var status = tsd.Pause();
```
