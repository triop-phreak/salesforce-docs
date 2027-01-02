---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3c58423c75b19678479b4ff23ba1f84356c771793f11e7cd0ddc5976af71263
title: Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendStart.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendStart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 774b2459a8e204f5e05828068ac3c20cfaa1c06939816ec9801d90616eaddb3c
products:
  - Marketing Cloud Engagement
---
# Start

Starts a triggered send and returns a status.

## Syntax

`Start()`

## Example

To start a triggered send, you must first initiatialize it by using the `TriggeredSend.Init` function. Next, call the `Start()` function on the initialized object to begin the triggered send.

```js
var tsd = TriggeredSend.Init("triggeredSend");
var status = tsd.Start();
```
