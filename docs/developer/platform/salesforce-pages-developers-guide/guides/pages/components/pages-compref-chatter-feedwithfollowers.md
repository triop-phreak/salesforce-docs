---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a87fe6455f92522538abf5c38cdfa88973e2bfb3f0f964b518f0c3173851ad
title: chatter:feedWithFollowers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-chatter-feedwithfollowers.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-feedwithfollowers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 693301ef53665c46e82a9cad59276f0e5c989715a6c39da7746dcd16c4143966
products:
  - Salesforce Platform
---

# chatter:feedWithFollowers

An integrated UI component that displays the Chatter feed for a record, as well as its list of followers. Note that Chatter components are unavailable for Visualforce pages on Force.com sites. Ext JS versions less than 3 should not be included on pages that use this component. Do not include this component inside an `<apex:form>` tag.

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`entityId`|id|Entity ID of the record for which to display the feed; for example, Contact.Id|Yes|20.0||
|`id`|String|An identifier that allows the component to be referenced by other components in the page.| |14.0|global|
|`onComplete`|String|The JavaScript invoked when the result of an AJAX update request completes on the client| |20.0||
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |14.0|global|
|`reRender`|Object|The ID of one or more components that are redrawn when the result of the action method returns to the client. This value can be a single ID, a comma-separated list of IDs, or a merge field expression for a list or collection of IDs.| |20.0||
|`showHeader`|Boolean|Shows a metabar header that includes UI tags, a Show/Hide button, and a Follow/Unfollow button| |20.0||

**See Also**  


-   [chatter:feed](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chatter-feed.md)

