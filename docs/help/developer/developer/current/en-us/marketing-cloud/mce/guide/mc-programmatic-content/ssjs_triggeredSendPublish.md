---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f1a278e7249a48859755e0bb5fe8d8fbbb56c7b120140316904fc6a24662f4
title: Publish
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendPublish.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendPublish.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 981130251f6644dcc0402775817d06304e188e4f03573aed05cf0f20ca9151a0
products:
  - Marketing Cloud Engagement
---
# Publish

Publishes changes and updates to a triggered send and returns a status

## Syntax

`Publish()`

## Example

To use the `Publish()` function, you must first initialize the triggered send object. Next, call the `Publish()` function on the initialized object.

```js
var tsd = TriggeredSend.Init("triggeredSend");
var status = tsd.Publish();
```
