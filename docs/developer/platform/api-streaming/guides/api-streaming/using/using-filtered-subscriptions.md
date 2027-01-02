---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2476d6ec40ee76ee5066bc4c53c2cd524e3eb98b2caad1fa17d2441605b5f6a
title: Filtered Subscriptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-filtered-subscriptions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-filtered-subscriptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9eb9f4ec2351c180efc2d456f8f5a065df65a0108d21301e3090bbde3772bf
products:
  - Salesforce Platform
---

# Filtered Subscriptions

Reduce the number of PushTopic event notifications by specifying record fields to filter on when you subscribe to a channel.

Specify the filter criteria in an expression you append to the subscription URI, as follows.

/topic/TopicName?&lt;expression&gt;

TopicName is the PushTopic name, and \<expression> is the expression containing one or more conditions. Join conditions with the `&` operator. Only the `&` operator is supported. Use this syntax for the \<expression>.

?fieldA=valueA&fieldB=valueB&...

Include each field used in a filter condition in the PushTopic query. The `&` operator acts like the logical OR operator, so record events are matched if any condition is true.


## Example

This subscription returns event notifications for records whose industry is Energy *or* shipping city is San Francisco.

```nolang
/topic/MyTopic?Industry='Energy'&ShippingCity='San Francisco'
```

The PushTopic query for this subscription includes the `Industry` and `ShippingCity` fields.

**note:** -   If you use an ID in filter criteria, use the 18-character ID format; 15-character IDs aren’t supported.
-   When using a shared CometD session with the `empApi` Lightning component, all subscriptions to the same PushTopic must specify the same filter. If the initial subscription doesn't use a filter, the subsequent subscriptions can't. For example, if you subscribe to `/topic/MyTopic?Name='SomeName'`, you can’t resubscribe to `/topic/MyTopic` or `/topic/MyTopic?Industry='Energy'` using the same CometD session. Shared CometD sessions apply to subscriptions you make with the `empApi` Lightning component only. The `empApi` component shares the CometD session when you open a second instance of `empApi` in a new tab, or in a new browser for the same Salesforce user session.

