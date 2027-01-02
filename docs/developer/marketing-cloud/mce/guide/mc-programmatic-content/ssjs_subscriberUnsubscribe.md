---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a1643f5be0c577a87cbf9a242ac16f3d1a9447ca1ee7920d97a98d9097dcebd
title: Unsubscribe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberUnsubscribe.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberUnsubscribe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25b3613bcf1e40750a5155f76bb2d0ab2cfa6703198cf82435066763d92fd2c6
products:
  - Marketing Cloud Engagement
---
# Unsubscribe

Sets a subscriber's status to Unsubscribed.

## Syntax

`Unsubscribe()`

## Example

To use the `Unsubscribe()` function, you must first initialize the subscriber object. Next, call the `Unsubscribe()` function on the initialized object.

```js
var subObj = Subscriber.Init("SubKey");
var status = subObj.Unsubscribe();
```
