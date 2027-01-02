---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f03d8047e7df7aaa478a93030a224a1b960db5c6c6318b5f63a514ca5a090595
title: "Example: Get Feed Elements Updated Since Last Request"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickreference_get_feed_items_updated_since_last_request.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickreference_get_feed_items_updated_since_last_request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bebbff41d765f74d302bc6b02864721e3e05a22444036756c4a7c0ba0f43de6
products:
  - Salesforce Platform
---

# Example: Get Feed Elements Updated Since Last Request

This example gets the feed elements updated since the last request.

## Resource

To get feed elements that were updated since the last call to a feeds resource, make a request to the value of the `updatesUrl` property of the Feed Element Page response body. Feed elements that are updated in the same second as the request aren’t returned.

These feeds return an `updatesUrl` property.

- Company—`/chatter/feeds/company/feed-elements`
- Files—`/chatter/feeds/files/me/feed-elements`
- Filter—[`/chatter/feeds/filter/me/{filterId}/feed-elements`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Filter-Feed-Resources)
- Groups—`/chatter/feeds/groups/me/feed-elements`
- News—`/chatter/feeds/news/me/feed-elements`
- People—`/chatter/feeds/people/me/feed-elements`
- Record—`/chatter/feeds/record/{recordId}/feed-elements`

This excerpt from the Feed Elements Page response body shows a sample value for the `updatesUrl` property:

```
{
...
..."updatesUrl" : "/services/data/v69.0/chatter/feeds
   /news/005D0000001LL8OIAW/feed-elements?updatedSince=2:1384811809000"
...
}
```

A feed element is considered to be updated if it was created since the last feed request, or if `sort=LastModifiedDateDesc` and a comment was added to the feed element since the last feed request. Adding likes and topics doesn’t update a feed element.

## HTTP method

GET

## Returns

Feed Element Page
