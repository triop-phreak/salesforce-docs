---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 432972081017cf6af6c65628ec52af4d9f7a7389d41a58c37aba2a77a9b89e39
title: chatter:newsfeed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatter-newsfeed.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-newsfeed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8055c5f5f2be3bea3eb768269c466dd998bd7fb232877e267e8fae7f2bafaee6
products:
  - Salesforce Platform
---

# chatter:newsfeed

Displays the Chatter NewsFeed for the current user. Note that Chatter components are unavailable for Visualforce pages on Force.com sites. Ext JS versions less than 3 should not be included on pages that use this component.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`onComplete`|String|The JavaScript function to call after a post or comment is added to the feed| |24.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`reRender`|Object|The ID of one or more components that are redrawn when the result of the action method returns to the client. This value can be a single ID, a comma-separated list of IDs, or a merge field expression for a list or collection of IDs.| |24.0||

