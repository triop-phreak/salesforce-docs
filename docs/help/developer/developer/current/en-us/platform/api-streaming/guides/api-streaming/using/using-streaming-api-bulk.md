---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4ed39cc2b67edcfe2c057ead97430ea3f8921d61c81a32f762c6005675d860
title: Bulk Subscriptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-bulk.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8163c8d991abbdb402af3235b76aa40e375be4eb5c9ce1c6544afd88a7ba594
products:
  - Salesforce Platform
---

# Bulk Subscriptions

You can subscribe to multiple topics at the same time.

To do so, send a JSON array of subscribe messages instead of a single subscribe message. For example this code subscribes to three topics:

```nolang
[
  {
     "channel": "/meta/subscribe",
     "clientId": "Un1q31d3nt1f13r",
     "subscription": "/topic/foo"
   },
  {
     "channel": "/meta/subscribe",
     "clientId": "Un1q31d3nt1f13r",
     "subscription": "/topic/bar"
   },
  {
     "channel": "/meta/subscribe",
     "clientId": "Un1q31d3nt1f13r",
     "subscription": "/topic/baz"
   }

]
```

For more information, see the [Bayeux Specification](http://svn.cometd.com/trunk/bayeux/bayeux.html#toc_57).

