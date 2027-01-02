---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1cec744934d2e15212a5e5b93a7e0c3f4b1f966222ebf0dca3aef002534d19
title: Attributes.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberAttributesRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberAttributesRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09d707f39ec99077275f8ec093ae3b54974888d72422f6afbd4723d101e3d29
products:
  - Marketing Cloud Engagement
---
# Attributes.Retrieve

Returns an array of attributes that are associated with a subscriber.

## Syntax

`Attributes.Retrieve()`

## Example

To use this function, first initialize the subscriber by using the `Subscriber.Init()` function.

```
var subObj = Subscriber.Init("SubKey");
var attributes = subObj.Attributes.Retrieve();
```
